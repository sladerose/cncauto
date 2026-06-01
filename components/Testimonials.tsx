import AnimateIn from "./AnimateIn";

const placeholders = [
  {
    quote:
      "CNC's did an outstanding job on my car after a minor collision. The finish was immaculate and the turnaround was quick. Couldn't be happier.",
    name: "Happy Customer",
    role: "Verified Client",
  },
  {
    quote:
      "Professional, reliable, and honest. My vehicle looks better than before the accident. The team kept me updated throughout. Highly recommended.",
    name: "Happy Customer",
    role: "Verified Client",
  },
  {
    quote:
      "The dent repair was flawless — you would never know it was there. Fair pricing and great communication from start to finish.",
    name: "Happy Customer",
    role: "Verified Client",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            Kind Words
          </p>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            What our customers say
          </h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Happy customers are what we work for.
          </p>
        </AnimateIn>

        <div className="grid md:grid-cols-3 gap-6">
          {placeholders.map((item, i) => (
            <AnimateIn key={i} delay={i * 120}>
              <div className="bg-card border border-border rounded-2xl p-6 flex flex-col hover:-translate-y-1 hover:shadow-md transition-all h-full">
                <div className="flex gap-1 mb-5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted text-sm leading-relaxed italic flex-1 mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-surface border border-border flex-shrink-0" />
                  <div>
                    <p className="text-foreground text-sm font-medium">{item.name}</p>
                    <p className="text-muted text-xs">{item.role}</p>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <p className="text-center text-muted text-sm mt-8">
          These are placeholder reviews. Got something to say?{" "}
          <a href="#contact" className="text-accent hover:underline">
            Tell us about your experience.
          </a>
        </p>
      </div>
    </section>
  );
}
