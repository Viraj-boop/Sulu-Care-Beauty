import { useState } from "react";
import { X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import serviceNails from "@/assets/service-nails.jpg";
import serviceBrows from "@/assets/service-brows.jpg";
import serviceMakeup from "@/assets/service-makeup.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import serviceLashes from "@/assets/service-lashes.jpg";
import beforeAfter1 from "@/assets/before-after-1.jpg";
import heroBeauty from "@/assets/hero-beauty.jpg";
import aboutSalon from "@/assets/about-salon.jpg";

const images = [
  { src: gallery1, alt: "Nail art design" },
  { src: gallery3, alt: "Bridal makeup" },
  { src: serviceNails, alt: "Nail polish collection" },
  { src: serviceLashes, alt: "Lash extension tools" },
  { src: gallery2, alt: "Beauty products" },
  { src: serviceBrows, alt: "Brow tools" },
  { src: serviceHair, alt: "Hair styling" },
  { src: serviceMakeup, alt: "Makeup brushes" },
  { src: beforeAfter1, alt: "Before and after nails" },
  { src: heroBeauty, alt: "Salon interior" },
  { src: aboutSalon, alt: "Salon workspace" },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 sm:pt-28">
        <div className="text-center section-padding pb-8">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-2">Our Work</p>
          <h1 className="font-heading text-4xl sm:text-5xl mb-4">Gallery</h1>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Browse our portfolio of beauty transformations.
          </p>
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 pb-20">
          <div className="columns-2 sm:columns-3 gap-4 space-y-4">
            {images.map((img, i) => (
              <div
                key={i}
                className="break-inside-avoid cursor-pointer group"
                onClick={() => setLightbox(i)}
              >
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-primary-foreground/80 hover:text-primary-foreground"
            onClick={() => setLightbox(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Gallery;
