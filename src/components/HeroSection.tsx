import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import heroImg from "@/assets/hero-beauty.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury beauty salon interior"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="relative z-10 container-narrow mx-auto px-4 sm:px-6 pt-20">
        <div className="max-w-2xl">
          {/* Offer banner */}
          <div className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm border border-gold/30 rounded-full px-4 py-1.5 mb-6 animate-fade-up">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-gold-light text-xs font-body font-medium tracking-wide uppercase">
              Special offer this week — 20% off lashes
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] text-primary-foreground mb-6 animate-fade-up stagger-1">
            Luxury Beauty{" "}
            <span className="italic text-gold-light">Experience</span>{" "}
            in Bahrain
          </h1>

          <p className="font-body text-primary-foreground/70 text-base sm:text-lg max-w-lg mb-8 leading-relaxed animate-fade-up stagger-2">
            Expert Russian nails, lash extensions, brow perfection & more. Your beauty transformation starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up stagger-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 gold-gradient text-primary-foreground font-body font-medium px-8 py-4 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Book on WhatsApp
            </a>
            <a
              href="/services"
              className="inline-flex items-center justify-center font-body text-primary-foreground/80 border border-primary-foreground/20 px-8 py-4 rounded-full hover:bg-primary-foreground/10 transition-all duration-300"
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
