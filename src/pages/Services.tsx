import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { getWhatsAppServiceUrl } from "@/lib/whatsapp";
import serviceNails from "@/assets/service-nails.jpg";
import serviceLashes from "@/assets/service-lashes.jpg";
import serviceBrows from "@/assets/service-brows.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import serviceMakeup from "@/assets/service-makeup.jpg";

interface ServiceItem {
  name: string;
  duration: string;
  price: string;
}

interface ServiceCategory {
  title: string;
  image: string;
  services: ServiceItem[];
}

const categories: ServiceCategory[] = [
  {
    title: "Nails",
    image: serviceNails,
    services: [
      { name: "Russian Manicure", duration: "60 min", price: "From 8 BD" },
      { name: "Gel Polish Application", duration: "45 min", price: "From 5 BD" },
      { name: "Nail Extensions", duration: "90 min", price: "From 12 BD" },
      { name: "Nail Art Design", duration: "30 min", price: "From 3 BD" },
    ],
  },
  {
    title: "Lashes",
    image: serviceLashes,
    services: [
      { name: "Classic Lash Extensions", duration: "90 min", price: "From 10 BD" },
      { name: "Volume Lash Extensions", duration: "120 min", price: "From 15 BD" },
      { name: "Lash Lift & Tint", duration: "60 min", price: "From 8 BD" },
    ],
  },
  {
    title: "Brows",
    image: serviceBrows,
    services: [
      { name: "Brow Lamination", duration: "45 min", price: "From 7 BD" },
      { name: "Brow Shaping & Tint", duration: "30 min", price: "From 4 BD" },
    ],
  },
  {
    title: "Hair",
    image: serviceHair,
    services: [
      { name: "Haircut & Styling", duration: "60 min", price: "From 8 BD" },
      { name: "Hair Coloring", duration: "120 min", price: "From 20 BD" },
      { name: "Hair Treatment (Keratin)", duration: "90 min", price: "From 25 BD" },
      { name: "Blowout", duration: "45 min", price: "From 5 BD" },
    ],
  },
  {
    title: "Makeup",
    image: serviceMakeup,
    services: [
      { name: "Full Glam Makeup", duration: "60 min", price: "From 15 BD" },
      { name: "Bridal Makeup", duration: "90 min", price: "From 30 BD" },
      { name: "Soft Glam / Natural", duration: "45 min", price: "From 10 BD" },
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 sm:pt-28">
        {/* Header */}
        <div className="text-center section-padding pb-8">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-2">What We Offer</p>
          <h1 className="font-heading text-4xl sm:text-5xl mb-4">Our Services</h1>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Premium beauty treatments tailored to enhance your natural beauty.
          </p>
        </div>

        {/* Categories */}
        <div className="container-narrow mx-auto px-4 sm:px-6 pb-20 space-y-16">
          {categories.map((cat, idx) => (
            <div
              key={cat.title}
              className={`flex flex-col ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 items-center`}
            >
              <div className="w-full lg:w-2/5">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-64 sm:h-80 object-cover"
                    loading="lazy"
                    width={800}
                    height={800}
                  />
                </div>
              </div>

              <div className="w-full lg:w-3/5">
                <h2 className="font-heading text-2xl sm:text-3xl mb-6">{cat.title}</h2>
                <div className="space-y-4">
                  {cat.services.map((s) => (
                    <div
                      key={s.name}
                      className="glass-card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-body font-medium text-foreground">{s.name}</h3>
                        <p className="font-body text-xs text-muted-foreground">{s.duration}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-heading text-sm text-primary font-medium">{s.price}</span>
                        <a
                          href={getWhatsAppServiceUrl(s.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 gold-gradient text-primary-foreground font-body text-xs font-medium px-4 py-2 rounded-full hover:scale-105 transition-transform"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Book
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Services;
