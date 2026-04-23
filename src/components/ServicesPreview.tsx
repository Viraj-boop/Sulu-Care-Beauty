import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import serviceNails from "@/assets/gallery-1.jpg";
import serviceBrows from "@/assets/service-brows.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import serviceMakeup from "@/assets/service-makeup.jpg";

const services = [
  { name: "Nails", desc: "Russian manicure, gel & extensions", image: serviceNails },
  { name: "Brows", desc: "Lamination & shaping", image: serviceBrows },
  { name: "Hair", desc: "Cut, color & treatments", image: serviceHair },
  { name: "Makeup", desc: "Bridal & special occasion", image: serviceMakeup },
];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-2">Our Services</p>
          <h2 className="font-heading text-3xl sm:text-4xl">Beauty, Perfected</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((s, i) => (
            <Link
              key={s.name}
              to="/services"
              className={`group relative overflow-hidden rounded-2xl aspect-[3/4] animate-fade-up stagger-${i + 1}`}
            >
              <img
                src={s.image}
                alt={s.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                width={800}
                height={800}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <h3 className="font-heading text-lg sm:text-xl text-primary-foreground mb-1">{s.name}</h3>
                <p className="font-body text-xs sm:text-sm text-primary-foreground/60">{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-primary hover:gap-3 transition-all"
          >
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
