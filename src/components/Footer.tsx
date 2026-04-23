import { Link } from "react-router-dom";
import { Instagram, MapPin, Clock, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-narrow mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-heading text-2xl mb-4">
              <span className="text-gold">Sulu Care</span> Beauty
            </h3>
            <p className="text-primary-foreground/70 font-body text-sm leading-relaxed">
              Premium beauty services in Bahrain. Your transformation begins here.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/services", label: "Services" },
                { to: "/gallery", label: "Gallery" },
                { to: "/about", label: "About" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-primary-foreground/60 hover:text-gold transition-colors text-sm font-body"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-4">Get in Touch</h4>
            <div className="flex flex-col gap-3 text-sm font-body text-primary-foreground/70">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                Jidhafs, Bu Quwah, Bahrain
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold" />
                10 AM – 8 PM (Sunday off)
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                +973 3466 0178
              </div>
              <a
                href="https://instagram.com/sulucare"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold" />
                @sulucare
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs text-primary-foreground/40 font-body">
          © {new Date().getFullYear()} Sulu Care Beauty. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
