import { MessageCircle, Clock } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const CTABanner = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="gold-gradient py-16 sm:py-20">
        <div className="container-narrow mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-primary-foreground/80" />
            <p className="font-body text-sm font-medium text-primary-foreground/80 tracking-wide uppercase">
              Limited slots daily
            </p>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-primary-foreground mb-4">
            Don't Wait — Book Now
          </h2>
          <p className="font-body text-primary-foreground/70 max-w-md mx-auto mb-8">
            Secure your appointment today and let us transform your look.
          </p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-foreground text-primary-foreground font-body font-medium px-8 py-4 rounded-full hover:bg-foreground/90 hover:scale-105 transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
