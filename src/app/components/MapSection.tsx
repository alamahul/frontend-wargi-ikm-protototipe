import { MapPin, Navigation, Leaf, Home, Search, Filter } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { ALL_IKM } from "../data/ikmData";
import { Checkbox } from "./ui/checkbox";

const GARUT_CENTER = [107.9087, -7.2278];

interface MapMarkerData {
  id: number | string;
  type: 'commodity' | 'ikm';
  lng: number;
  lat: number;
  name: string;
  amount?: string;
  owner?: string;
  category?: string;
  isFeatured?: boolean;
  kecamatan?: string;
  kbli?: string;
  certifications?: string[];
  scale?: 'Mikro' | 'Kecil' | 'Menengah';
  image?: string;
  description?: string;
}

const generateCommodityData = (centerLng: number, centerLat: number, count: number): MapMarkerData[] => {
  const data: MapMarkerData[] = [];
  const commodities = ['Jagung', 'Akar Wangi', 'Sutera', 'Kopi', 'Kulit', 'Batik Garutan', 'Bambu'];
  const kecamatans = ['tarogong-kidul', 'garut-kota', 'samarang', 'cikajang', 'cilawu'];

  for (let i = 0; i < count; i++) {
    const lngOffset = (Math.random() - 0.5) * 0.25;
    const latOffset = (Math.random() - 0.5) * 0.25;

    data.push({
      id: `cmd-${i}`,
      type: 'commodity',
      lng: centerLng + lngOffset,
      lat: centerLat + latOffset,
      name: commodities[Math.floor(Math.random() * commodities.length)],
      amount: `${Math.floor(Math.random() * 50) + 10} Ton`,
      kecamatan: kecamatans[Math.floor(Math.random() * kecamatans.length)],
    });
  }
  return data;
};

const getScaleFromEmployees = (employees: number): 'Mikro' | 'Kecil' | 'Menengah' => {
  if (employees < 20) return 'Mikro';
  if (employees < 100) return 'Kecil';
  return 'Menengah';
};

export function MapSection() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  const [search, setSearch] = useState("");
  const [kecamatan, setKecamatan] = useState("");
  const [kbli, setKbli] = useState("");
  const [filterHalal, setFilterHalal] = useState(false);
  const [filterPirt, setFilterPirt] = useState(false);
  const [filterSni, setFilterSni] = useState(false);

  const [ikmData] = useState<MapMarkerData[]>(() => {
    const ikms: MapMarkerData[] = ALL_IKM.map(ikm => ({
      id: ikm.id,
      type: 'ikm',
      lng: ikm.coords.lng,
      lat: ikm.coords.lat,
      name: ikm.name,
      owner: ikm.owner,
      category: ikm.sector,
      isFeatured: ikm.isFeatured,
      kecamatan: ikm.kecamatan,
      kbli: ikm.kbli,
      certifications: ikm.certifications,
      scale: getScaleFromEmployees(ikm.employees),
      image: ikm.image,
      description: ikm.description
    }));
    
    const commodities = generateCommodityData(GARUT_CENTER[0], GARUT_CENTER[1], 20);
    return [...ikms, ...commodities];
  });

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: GARUT_CENTER as [number, number],
      zoom: 13,
      pitch: 45,
      bearing: -10,
      attributionControl: false,
    });

    map.current.addControl(
      new maplibregl.NavigationControl({
        visualizePitch: true,
      }),
      "top-right"
    );

    map.current.on('load', () => {
      const layers = map.current!.getStyle().layers;
      const buildingLayer = layers.find(l => l.id.includes('building') || l['source-layer'] === 'building');
      const has3D = layers.some(l => l.type === 'fill-extrusion');

      if (buildingLayer && buildingLayer.source && !has3D) {
        map.current!.addLayer({
          'id': '3d-buildings',
          'source': buildingLayer.source,
          'source-layer': 'building',
          'filter': ['==', 'extrude', 'true'],
          'type': 'fill-extrusion',
          'minzoom': 14,
          'paint': {
            'fill-extrusion-color': '#e2e8f0',
            'fill-extrusion-height': [
              'interpolate', ['linear'], ['zoom'],
              14, 0,
              14.05, ['get', 'height']
            ],
            'fill-extrusion-base': [
              'interpolate', ['linear'], ['zoom'],
              14, 0,
              14.05, ['get', 'min_height']
            ],
            'fill-extrusion-opacity': 0.8
          }
        });
      }
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!map.current) return;

    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    const filteredData = ikmData.filter(item => {
      if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (kecamatan && item.kecamatan !== kecamatan) return false;

      if (item.type === 'ikm') {
        if (kbli && item.kbli !== kbli) return false;
        if (filterHalal && !item.certifications?.includes('halal')) return false;
        if (filterPirt && !item.certifications?.includes('pirt')) return false;
        if (filterSni && !item.certifications?.includes('sni')) return false;
      } else {
        if (kbli || filterHalal || filterPirt || filterSni) return false;
      }

      return true;
    });

    const leafIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58 1 9.3A7 7 0 0 1 11 20z"/><path d="M19 2c-2.26 4.33-5.27 7.14-8 10"/></svg>`;
    const homeIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;

    filteredData.forEach((item) => {
      const el = document.createElement("div");

      if (item.type === 'commodity') {
        el.className = "w-7 h-7 bg-orange-500 text-white rounded-full border-2 border-white shadow-md cursor-pointer flex items-center justify-center z-10 relative";
        el.innerHTML = leafIcon;
      } else {
        if (item.isFeatured) {
          el.className = "w-8 h-8 bg-amber-400 text-amber-950 rounded-full border-2 border-white shadow-md cursor-pointer flex items-center justify-center z-20 relative";
          el.innerHTML = homeIcon;

          const pulse = document.createElement("div");
          pulse.className = "absolute -inset-1.5 rounded-full bg-amber-400/50 animate-ping pointer-events-none";
          el.appendChild(pulse);
        } else {
          el.className = "w-7 h-7 bg-teal-500 text-white rounded-full border-2 border-white shadow-md cursor-pointer flex items-center justify-center z-0 relative";
          el.innerHTML = homeIcon;
        }
      }

      let popupHtml = '';
      if (item.type === 'commodity') {
        popupHtml = `
          <div class="p-1 min-w-[150px] font-sans">
            <div class="text-[10px] font-bold text-orange-600 mb-1 uppercase tracking-wider">Sentra Komoditas</div>
            <div class="text-sm font-semibold text-slate-800 mb-1">${item.name}</div>
            <div class="text-xs text-slate-600 mb-3 flex justify-between border-b border-slate-100 pb-2">
              <span>Potensi:</span> <span class="font-medium text-slate-800">${item.amount}</span>
            </div>
            <a href="/potensi-industri" class="block text-[11px] bg-orange-50 text-orange-600 hover:bg-orange-100 px-3 py-1.5 rounded font-medium transition-colors text-center border border-orange-200">Lihat Detail Potensi</a>
          </div>
        `;
      } else {
        const badge = item.isFeatured ? `<div class="absolute -top-3 -right-3 bg-amber-400 text-amber-900 text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm border border-white z-10">Unggulan</div>` : '';
        const imgUrl = item.image || `https://ui-avatars.com/api/?name=${item.name.replace(/ /g, '+')}&background=0D8ABC&color=fff&size=64`;

        let certTags = '';
        if (item.certifications && item.certifications.length > 0) {
          certTags = item.certifications.map(c => `<span class="px-1.5 py-0.5 bg-green-100 text-green-700 text-[9px] rounded font-semibold uppercase">${c}</span>`).join(' ');
        }

        popupHtml = `
          <div class="p-1 min-w-[200px] font-sans relative">
            ${badge}
            <div class="mb-2 w-full h-24 overflow-hidden rounded-lg bg-slate-100">
               <img src="${imgUrl}" alt="${item.name}" class="w-full h-full object-cover" />
            </div>
            <div class="flex flex-col gap-1 mb-2 border-b border-slate-100 pb-2">
               <div class="text-sm font-bold text-slate-800 leading-tight">${item.name}</div>
               <div class="text-[10px] text-slate-500 uppercase tracking-wide">KBLI ${item.kbli} - ${item.category}</div>
               <div class="text-[10px] text-blue-600 font-semibold">Skala ${item.scale}</div>
               ${certTags ? `<div class="flex gap-1 mt-1">${certTags}</div>` : ''}
               <div class="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">${item.description}</div>
            </div>
            <a href="/direktori-ikm/${item.id}" class="block text-[11px] bg-teal-50 text-teal-700 hover:bg-teal-100 px-3 py-1.5 rounded font-medium transition-colors text-center border border-teal-200">Lihat Profil IKM</a>
          </div>
        `;
      }

      const popup = new maplibregl.Popup({
        offset: 15,
        closeButton: true,
        closeOnClick: true,
        maxWidth: '300px'
      }).setHTML(popupHtml);

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([item.lng, item.lat])
        .setPopup(popup)
        .addTo(map.current!);

      markersRef.current.push(marker);
    });

  }, [search, kecamatan, kbli, filterHalal, filterPirt, filterSni, ikmData]);

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block glass px-4 py-2 rounded-full mb-2 bg-white/50 dark:bg-slate-800/50">
              <span className="text-sm text-teal-500 font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Peta Sebaran Komoditas & IKM
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
              Peta Potensi & <br />
              <span className="text-teal-600 dark:text-teal-400">Sentra Industri Unggulan Garut</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Temukan persebaran komoditas unggulan di setiap kecamatan dengan mudah melalui peta analitik cerdas kami. Identifikasi sentra industri kulit, akar wangi, sutera, dan kuliner khas Garut.
            </p>

            <ul className="space-y-4 mt-6">
              <li className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Peta Interaktif 3D</h4>
                  <p className="text-sm text-muted-foreground">Lihat sebaran ribuan IKM di 42 Kecamatan dengan visual yang menarik.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Peluang Usaha Daerah</h4>
                  <p className="text-sm text-muted-foreground">Temukan komoditas andalan dan peluang bisnis strategis di Garut.</p>
                </div>
              </li>
            </ul>

            <div className="mt-6 p-4 glass rounded-xl border border-border/50 flex flex-wrap gap-4 items-center">
              <div className="text-xs font-bold text-muted-foreground uppercase w-full mb-1">Legenda Peta:</div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0">
                  <Leaf className="w-3.5 h-3.5" />
                </div>
                Sentra Komoditas
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-6 h-6 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center shrink-0 relative">
                  <Home className="w-3 h-3" />
                  <div className="absolute -inset-1 rounded-full bg-amber-400/50 animate-ping -z-10"></div>
                </div>
                IKM Unggulan
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center shrink-0">
                  <Home className="w-3 h-3" />
                </div>
                IKM Reguler
              </div>
            </div>
          </div>

          <div className="relative h-full flex flex-col gap-4">
            {/* Filter Box Moved Above Map */}
            <div className="w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 mb-1">
                <Filter className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Filter Eksplorasi</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Cari Nama Usaha..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 dark:bg-slate-800 dark:text-slate-200"
                  />
                </div>

                <div>
                  <select
                    value={kecamatan}
                    onChange={(e) => setKecamatan(e.target.value)}
                    className="w-full text-xs px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 appearance-none cursor-pointer"
                  >
                    <option value="">Semua Kecamatan</option>
                    <option value="tarogong-kidul">Tarogong Kidul</option>
                    <option value="garut-kota">Garut Kota</option>
                    <option value="samarang">Samarang</option>
                    <option value="cikajang">Cikajang</option>
                    <option value="cilawu">Cilawu</option>
                    <option value="cisaat">Cisaat</option>
                  </select>
                </div>

                <div>
                  <select
                    value={kbli}
                    onChange={(e) => setKbli(e.target.value)}
                    className="w-full text-xs px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-teal-500 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 appearance-none cursor-pointer"
                  >
                    <option value="">Kategori KBLI</option>
                    <option value="1079">1079 - Industri Makanan</option>
                    <option value="1511">1511 - Industri Kulit</option>
                    <option value="1313">1313 - Industri Batik</option>
                    <option value="1411">1411 - Pakaian Jadi</option>
                    <option value="2593">2593 - Alat Potong/Logam</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 border-t border-slate-100 dark:border-slate-800 mt-2">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Legalitas:</div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      id="filter-halal"
                      checked={filterHalal}
                      onCheckedChange={(c) => setFilterHalal(!!c)}
                      className="border-slate-300 dark:border-slate-600 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                    />
                    <label htmlFor="filter-halal" className="text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">Sertifikat Halal</label>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      id="filter-pirt"
                      checked={filterPirt}
                      onCheckedChange={(c) => setFilterPirt(!!c)}
                      className="border-slate-300 dark:border-slate-600 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                    />
                    <label htmlFor="filter-pirt" className="text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">PIRT / BPOM</label>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      id="filter-sni"
                      checked={filterSni}
                      onCheckedChange={(c) => setFilterSni(!!c)}
                      className="border-slate-300 dark:border-slate-600 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                    />
                    <label htmlFor="filter-sni" className="text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">Standar SNI</label>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-blue-500/20 blur-3xl rounded-full transform scale-90 -z-10 mt-32"></div>
            <div className="glass rounded-3xl overflow-hidden shadow-2xl border border-white/40 dark:border-white/10 relative h-[500px] lg:h-[600px] flex">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10 flex flex-col justify-end p-6 pointer-events-none">
                <div className="flex items-center gap-2 text-white mb-1">
                  <Navigation className="w-4 h-4 text-teal-400" />
                  <span className="text-sm font-medium">Visualisasi Sebaran IKM</span>
                </div>
                <div className="text-white/70 text-xs">Peta interaktif 3D data geospasial Kabupaten Garut</div>
              </div>

              <style dangerouslySetInnerHTML={{
                __html: `
              .maplibregl-popup-content {
                border-radius: 12px;
                padding: 12px;
                box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
                border: 1px solid rgba(0,0,0,0.05);
              }
              .maplibregl-popup-close-button {
                top: 8px;
                right: 8px;
                color: #94a3b8;
                font-size: 16px;
                z-index: 20;
              }
              .maplibregl-popup-close-button:hover {
                background: rgba(0,0,0,0.1);
                border-radius: 50%;
                color: #0f172a;
              }
            `}} />

              <div ref={mapContainer} className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
