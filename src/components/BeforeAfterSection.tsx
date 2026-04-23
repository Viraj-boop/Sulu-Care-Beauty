import beforeAfter1 from "@/assets/before-after-1.jpg";
import gallery1 from "@/assets/gallery-1.jpg";

const BeforeAfterSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-2">Transformations</p>
          <h2 className="font-heading text-3xl sm:text-4xl">Before & After</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src={beforeAfter1}
              alt="Nail transformation before and after"
              className="w-full h-64 sm:h-80 object-cover"
              loading="lazy"
              width={800}
              height={512}
            />
            <div className="p-4 bg-card text-center">
              <p className="font-heading text-base text-foreground">Nail Transformation</p>
              <p className="font-body text-xs text-muted-foreground mt-1">Russian manicure with gel extensions</p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src={gallery1}
              alt="Nail art transformation"
              className="w-full h-64 sm:h-80 object-cover"
              loading="lazy"
              width={800}
              height={800}
            />
            <div className="p-4 bg-card text-center">
              <p className="font-heading text-base text-foreground">Nail Art Design</p>
              <p className="font-body text-xs text-muted-foreground mt-1">Custom gold accent nail art</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
