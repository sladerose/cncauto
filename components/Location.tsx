import AnimateIn from "./AnimateIn";

const ADDRESS = "83 Longacres Dr, Doon Heights, Kingsburgh, 4126";
const MAPS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
const EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export default function Location() {
  return (
    <section id="location" className="py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            Find Us
          </p>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Visit the workshop
          </h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Based in Kingsburgh. Bring your car in — we will take a look.
          </p>
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <AnimateIn>
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm h-80 lg:h-full min-h-72">
              <iframe
                src={EMBED_SRC}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "288px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="CNC's Auto Restorations location"
              />
            </div>
          </AnimateIn>

          <AnimateIn delay={150}>
            <div className="space-y-5">
              <div className="bg-card border border-border rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center flex-shrink-0 text-accent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wide mb-1">Address</p>
                  <p className="text-foreground font-semibold leading-snug">{ADDRESS}</p>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center flex-shrink-0 text-accent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wide mb-1">Hours</p>
                  <p className="text-foreground font-semibold">Mon – Fri: 8am – 5pm</p>
                  <p className="text-muted text-sm">Saturday by arrangement</p>
                </div>
              </div>

              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                </svg>
                Get Directions
              </a>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
