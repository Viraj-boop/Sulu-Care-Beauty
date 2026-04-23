import { MessageCircle, Instagram, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 sm:pt-28">
        <div className="text-center section-padding pb-8">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-2">Get in Touch</p>
          <h1 className="font-heading text-4xl sm:text-5xl mb-4">Contact Us</h1>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Ready to book? Reach out via WhatsApp for instant booking.
          </p>
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact info */}
            <div className="space-y-6">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading text-lg">WhatsApp</h3>
                  <p className="font-body text-sm text-muted-foreground">+973 3466 0178</p>
                  <p className="font-body text-xs text-primary mt-1">Tap to book instantly →</p>
                </div>
              </a>

              <a
                href="https://instagram.com/sulucare"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading text-lg">Instagram</h3>
                  <p className="font-body text-sm text-muted-foreground">@sulucare</p>
                  <p className="font-body text-xs text-primary mt-1">Follow for latest work →</p>
                </div>
              </a>

              <div className="glass-card p-6 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading text-lg">Call Us</h3>
                  <p className="font-body text-sm text-muted-foreground">+973 3466 0178</p>
                </div>
              </div>

              <div className="glass-card p-6 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading text-lg">Location</h3>
                  <p className="font-body text-sm text-muted-foreground">Jidhafs, Bu Quwah, Bahrain</p>
                  <p className="font-body text-xs text-muted-foreground">Open 10 AM – 8 PM (Sunday off)</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14345.67!2d50.52!3d26.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49af752b4e1a85%3A0x5e9e2b15b2c7d9d0!2sJidhafs%2C%20Bahrain!5e0!3m2!1sen!2sbh!4v1700000000000!5m2!1sen!2sbh"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sulu Care Beauty location"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Contact;
