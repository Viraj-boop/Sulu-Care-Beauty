import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const FloatingWhatsApp = () => {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 gold-gradient text-primary-foreground px-5 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-float group"
      aria-label="Book on WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="font-body font-medium text-sm hidden sm:inline">Book on WhatsApp</span>
    </a>
  );
};

export default FloatingWhatsApp;
