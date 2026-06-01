export default function QuoteStrip() {
  return (
    <div className="bg-accent py-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-8 -left-8 w-48 h-48 rounded-full bg-white/5" />
        <div className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute top-1/2 left-1/4 w-96 h-px bg-white/10" />
      </div>
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <p className="text-3xl sm:text-4xl font-bold text-white leading-snug">
          &ldquo;No shortcuts. No fuss.<br />
          Just great work, every time.&rdquo;
        </p>
        <p className="text-white/60 mt-5 text-sm font-medium tracking-wide uppercase">
          The CNC&apos;s Auto Restorations promise
        </p>
        <a
          href="#contact"
          className="inline-block mt-8 bg-white text-accent font-semibold px-8 py-3 rounded-xl hover:bg-accent-light transition-colors"
        >
          Get a Free Quote
        </a>
      </div>
    </div>
  );
}
