import { MapPin, Navigation, Leaf, Home } from "lucide-react";
import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const GARUT_CENTER = [107.9087, -7.2278];

interface MapMarkerData {
  type: 'commodity' | 'ikm';
  lng: number;
  lat: number;
  name: string;
  amount?: string;
  owner?: string;
  isFeatured?: boolean;
}

const generateRandomData = (centerLng: number, centerLat: number, count: number): MapMarkerData[] => {
  const data: MapMarkerData[] = [];
  const commodities = ['Jagung', 'Akar Wangi', 'Sutera', 'Kopi', 'Kulit', 'Batik Garutan', 'Bambu'];
  
  for (let i = 0; i < count; i++) {
    const lngOffset = (Math.random() - 0.5) * 0.25;
    const latOffset = (Math.random() - 0.5) * 0.25;
    
    // 30% chance for commodity, 70% chance for IKM
    if (Math.random() > 0.7) {
      data.push({
        type: 'commodity',
        lng: centerLng + lngOffset,
        lat: centerLat + latOffset,
        name: commodities[Math.floor(Math.random() * commodities.length)],
        amount: `${Math.floor(Math.random() * 50) + 10} Ton`,
      });
    } else {
      data.push({
        type: 'ikm',
        lng: centerLng + lngOffset,
        lat: centerLat + latOffset,
        name: `IKM ${i + 1} Garut`,
        owner: `Bapak/Ibu ${['Budi', 'Siti', 'Ahmad', 'Ani', 'Asep', 'Dewi'][Math.floor(Math.random() * 6)]}`,
        isFeatured: Math.random() > 0.8, // 20% are featured
      });
    }
  }
  return data;
};

export function MapSection() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://tiles.openfreemap.org/styles/liberty", // OpenFreeMap Liberty style
      center: GARUT_CENTER as [number, number],
      zoom: 14.5, // Zoom in closer to see 3D buildings
      pitch: 60, // 3D tilt
      bearing: -20, // Tilt angle
      attributionControl: false,
    });

    // Add navigation controls
    map.current.addControl(
      new maplibregl.NavigationControl({
        visualizePitch: true,
      }),
      "top-right"
    );

    map.current.on('load', () => {
      // Add 3D buildings if not already present in the style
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

    // Generate and add markers with popups
    const randomData = generateRandomData(GARUT_CENTER[0], GARUT_CENTER[1], 45);
    
    // SVG icons
    const leafIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58 1 9.3A7 7 0 0 1 11 20z"/><path d="M19 2c-2.26 4.33-5.27 7.14-8 10"/></svg>`;
    const homeIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;

    randomData.forEach((item, index) => {
      const ikmId = index + 1; // Simulasi ID IKM
      const el = document.createElement("div");
      
      // Styling the marker based on type and featured status with custom icons
      if (item.type === 'commodity') {
        el.className = "w-7 h-7 bg-orange-500 text-white rounded-full border-2 border-white shadow-md cursor-pointer flex items-center justify-center z-10 hover:scale-110 transition-transform";
        el.innerHTML = leafIcon;
      } else {
        if (item.isFeatured) {
          el.className = "w-8 h-8 bg-amber-400 text-amber-950 rounded-full border-2 border-white shadow-md cursor-pointer flex items-center justify-center z-20 hover:scale-110 transition-transform relative";
          el.innerHTML = homeIcon;
          
          const pulse = document.createElement("div");
          pulse.className = "absolute -inset-1.5 rounded-full bg-amber-400/50 animate-ping pointer-events-none";
          el.appendChild(pulse);
        } else {
          el.className = "w-7 h-7 bg-teal-500 text-white rounded-full border-2 border-white shadow-md cursor-pointer flex items-center justify-center z-0 hover:scale-110 transition-transform";
          el.innerHTML = homeIcon;
        }
      }

      // Create Popup HTML content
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
        const imgUrl = `https://ui-avatars.com/api/?name=${item.name.replace(/ /g, '+')}&background=0D8ABC&color=fff&size=64`;
        
        popupHtml = `
          <div class="p-1 min-w-[180px] font-sans relative">
            ${badge}
            <div class="flex items-center gap-3 mb-3 border-b border-slate-100 pb-3 mt-1">
              <img src="${imgUrl}" alt="${item.name}" class="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm" />
              <div>
                <div class="text-sm font-bold text-slate-800 leading-tight mb-0.5">${item.name}</div>
                <div class="text-[10px] text-slate-500 uppercase tracking-wide">Pemilik: ${item.owner}</div>
              </div>
            </div>
            <a href="/direktori-ikm/${ikmId}" class="block text-[11px] bg-teal-50 text-teal-700 hover:bg-teal-100 px-3 py-1.5 rounded font-medium transition-colors text-center border border-teal-200">Lihat Profil IKM</a>
          </div>
        `;
      }

      // Initialize Popup
      const popup = new maplibregl.Popup({ 
        offset: 15, 
        closeButton: true,
        closeOnClick: true,
        maxWidth: '300px'
      }).setHTML(popupHtml);

      // Initialize Marker and attach Popup
      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([item.lng, item.lat])
        .setPopup(popup)
        .addTo(map.current!);

      // Show popup on hover (optional enhancement for quick viewing)
      el.addEventListener('mouseenter', () => {
        if (!popup.isOpen()) marker.togglePopup();
      });
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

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
          
          <div className="relative h-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-blue-500/20 blur-3xl rounded-full transform scale-90 -z-10"></div>
            <div className="glass rounded-3xl overflow-hidden shadow-2xl border border-white/40 dark:border-white/10 relative h-[500px] lg:h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10 flex flex-col justify-end p-6 pointer-events-none">
                <div className="flex items-center gap-2 text-white mb-1">
                  <Navigation className="w-4 h-4 text-teal-400" />
                  <span className="text-sm font-medium">Visualisasi Sebaran IKM</span>
                </div>
                <div className="text-white/70 text-xs">Peta interaktif 3D data geospasial Kabupaten Garut</div>
              </div>
              
              {/* Tambahkan style CSS inline untuk kustomisasi tampilan popup dari MapLibre */}
              <style dangerouslySetInnerHTML={{__html: `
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
                }
                .maplibregl-popup-close-button:hover {
                  background: transparent;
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
