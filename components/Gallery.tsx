import Image from "next/image";
import AnimateIn from "./AnimateIn";

const repairs = [
  {
    src: "/before-after-1.webp",
    alt: "Kia hatchback — major door panel damage repaired",
    label: "Door Panel Repair",
  },
  {
    src: "/before-after-2.webp",
    alt: "Toyota RAV4 — door dent and scuff repaired",
    label: "Dent & Scuff Repair",
  },
  {
    src: "/before-after-3.webp",
    alt: "Hyundai — bonnet dent removed",
    label: "Bonnet Dent Removal",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            Our Work
          </p>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Before &amp; After
          </h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Real jobs. Real results. See what we can do.
          </p>
        </AnimateIn>

        <div className="grid md:grid-cols-3 gap-6">
          {repairs.map((r, i) => (
            <AnimateIn key={r.src} delay={i * 120}>
              <div className="bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all group">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src={r.src}
                    alt={r.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="px-5 py-4 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  <p className="text-foreground font-medium text-sm">{r.label}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn className="text-center mt-12" delay={200}>
          <p className="text-muted text-sm mb-4">
            Want results like these for your car?
          </p>
          <a
            href="#contact"
            className="inline-block bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
          >
            Get a Free Quote
          </a>
        </AnimateIn>
      </div>
    </section>
  );
}
