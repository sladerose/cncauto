import AnimateIn from "./AnimateIn";

const highlights = [
  { title: "Accident Repairs", desc: "Full structural restoration" },
  { title: "Refinishing", desc: "Factory-quality paint finish" },
  { title: "Dent Removal", desc: "Flawless bodywork repair" },
  { title: "Panel Beating", desc: "Precision metalwork" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <AnimateIn>
            <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              A workshop built on trust &amp; care
            </h2>
            <p className="text-muted leading-relaxed mb-5 text-lg">
              CNC&apos;s Auto Restorations is a proudly family-run workshop. We
              started with a simple belief: every vehicle that comes through our
              doors deserves honest work, quality materials, and a team that
              genuinely cares.
            </p>
            <p className="text-muted leading-relaxed mb-10">
              Whether it&apos;s a small dent or a full restoration after an accident,
              we treat your car with the same respect we&apos;d give our own. No
              shortcuts. No fuss. Just great work.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-3xl font-bold text-accent">100%</p>
                <p className="text-sm text-muted mt-1">Quality Guaranteed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">Fast</p>
                <p className="text-sm text-muted mt-1">Turnaround</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">Honest</p>
                <p className="text-sm text-muted mt-1">Pricing Always</p>
              </div>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <AnimateIn key={item.title} delay={i * 100}>
                <div className="bg-card border border-border rounded-2xl p-6 hover:border-accent/40 hover:-translate-y-1 hover:shadow-md transition-all h-full">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent mb-4" />
                  <h3 className="text-foreground font-semibold mb-1">{item.title}</h3>
                  <p className="text-muted text-sm">{item.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
