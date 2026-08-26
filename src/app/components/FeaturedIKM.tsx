import { Link } from "react-router";
import { Button } from "./ui/button";
import { ChevronRight, MapPin, Tag } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";

export function FeaturedIKM() {
  const ikms = [
    {
      id: 1,
      name: "Sukaregang Leather Craft",
      location: "Kec. Garut Kota",
      category: "Industri Kulit",
      image: "https://images.unsplash.com/photo-1477695738870-8cdcc8c52d43?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Akar Wangi Astuti",
      location: "Kec. Samarang",
      category: "Kerajinan Tangan",
      image: "https://images.unsplash.com/photo-1615598124237-7f8e815eebcd?q=80&w=1964&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Chocodot Garut",
      location: "Kec. Tarogong Kidul",
      category: "Makanan Minuman",
      image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=2024&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Sutra Alam Jaya",
      location: "Kec. Karangpawitan",
      category: "Tekstil & Pakaian",
      image: "https://images.unsplash.com/photo-1528318269466-69f82631584c?q=80&w=1978&auto=format&fit=crop",
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">
            Jelajahi <span className="text-teal-600 dark:text-teal-400">Potensi Lokal</span> Unggulan
          </h2>
          <p className="text-muted-foreground">
            Temukan berbagai produk berkualitas karya anak bangsa dari para pelaku Industri Kecil dan Menengah di Kabupaten Garut.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full mb-12 relative px-4 sm:px-0"
        >
          <CarouselContent className="-ml-4 sm:-ml-6">
            {ikms.map((ikm) => (
              <CarouselItem key={ikm.id} className="pl-4 sm:pl-6 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <Link to={`/direktori-ikm/${ikm.id}`} className="group rounded-2xl overflow-hidden glass border border-border/50 hover:border-teal-500/30 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1 bg-card block h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                    <ImageWithFallback 
                      src={ikm.image} 
                      alt={ikm.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-medium text-lg mb-2 text-card-foreground group-hover:text-teal-600 transition-colors line-clamp-1">{ikm.name}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{ikm.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Tag className="w-3.5 h-3.5" />
                        <span>{ikm.category}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden sm:block">
            <CarouselPrevious className="-left-4 lg:-left-12 bg-white dark:bg-slate-900 border-border/50 text-foreground hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:text-teal-600 dark:hover:text-teal-400" />
            <CarouselNext className="-right-4 lg:-right-12 bg-white dark:bg-slate-900 border-border/50 text-foreground hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:text-teal-600 dark:hover:text-teal-400" />
          </div>
        </Carousel>


        <div className="flex justify-center">
          <Link to="/direktori-ikm">
            <Button size="lg" variant="outline" className="px-8 group border-teal-500/20 hover:bg-teal-50 dark:hover:bg-teal-950/30 text-teal-700 dark:text-teal-400">
              Lihat Semua Direktori
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
