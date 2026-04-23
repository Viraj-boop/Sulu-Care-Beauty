import { Instagram, Play } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import serviceHair from "@/assets/service-hair.jpg";

const reels = [
  { image: gallery1, label: "Nail Art" },
  { image: gallery3, label: "Bridal Glam" },
  { image: serviceHair, label: "Hair Goals" },
  { image: gallery2, label: "Studio Tour" },
];

const InstagramReels = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Instagram className="w-5 h-5 text-primary" />
            <p className="text-primary font-body text-sm font-medium tracking-widest uppercase">Follow Us</p>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl">Beauty Reels</h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {reels.map((reel, i) => (
            <a
              key={i}
              href="https://instagram.com/sulucare"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex-shrink-0 w-48 sm:w-56 aspect-[9/16] rounded-2xl overflow-hidden snap-center"
            >
              <img
                src={reel.image}
                alt={reel.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/50 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 text-primary-foreground fill-primary-foreground" />
                </div>
                <p className="font-body text-xs text-primary-foreground font-medium">{reel.label}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramReels;
