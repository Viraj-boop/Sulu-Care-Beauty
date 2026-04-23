import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Fatima A.",
    text: "The best nail salon in Bahrain! My Russian manicure lasted 4 weeks. Absolutely stunning work.",
    rating: 5,
  },
  {
    name: "Sara M.",
    text: "I got my lashes done here and they look so natural yet full. The attention to detail is incredible.",
    rating: 5,
  },
  {
    name: "Noora K.",
    text: "Amazing experience from start to finish. The salon is beautiful and the results are always perfect.",
    rating: 5,
  },
  {
    name: "Maryam H.",
    text: "My go-to salon for bridal makeup. They made me feel like a queen on my special day!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-2">Testimonials</p>
          <h2 className="font-heading text-3xl sm:text-4xl">What Our Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`glass-card p-6 animate-fade-up stagger-${i + 1}`}
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
              <p className="font-heading text-sm font-medium text-foreground">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
