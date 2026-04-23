import { MapPin, Clock, Award, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CTABanner from "@/components/CTABanner";
import aboutSalon from "@/assets/about-salon.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 sm:pt-28">
        <div className="text-center section-padding pb-8">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-2">Our Story</p>
          <h1 className="font-heading text-4xl sm:text-5xl mb-4">About Sulu Care Beauty</h1>
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 pb-16">
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            <div className="w-full lg:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={aboutSalon}
                  alt="Sulu Care Beauty salon"
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </div>
            </div>

            <div className="w-full lg:w-1/2 space-y-6">
              <p className="font-body text-muted-foreground leading-relaxed">
                Welcome to <strong className="text-foreground">Sulu Care Beauty</strong>, where luxury meets artistry. Located in the heart of Jidhafs, Bahrain, we specialize in premium beauty services designed to make every client feel confident and radiant.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                From Russian-technique manicures to stunning lash extensions and flawless bridal makeup, our skilled team delivers exceptional results using only the finest products and techniques.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                Every visit to Sulu Care Beauty is more than a service — it's an experience of self-care and transformation in a warm, elegant environment.
              </p>
            </div>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {[
              { icon: Clock, title: "Working Hours", desc: "10 AM – 8 PM daily\nSunday: Closed" },
              { icon: MapPin, title: "Location", desc: "Jidhafs, Bu Quwah\nBahrain" },
              { icon: Award, title: "Experience", desc: "Professional beauty\nservices since day one" },
              { icon: Heart, title: "Our Promise", desc: "Premium quality &\npersonalized care" },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 text-center">
                <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-base mb-2">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground whitespace-pre-line">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <CTABanner />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default About;
