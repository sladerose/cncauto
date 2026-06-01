export default function Footer() {
  return (
    <footer className="bg-foreground py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-white font-bold text-base">
            CNC<span className="text-accent">&apos;s</span> Auto Restorations
          </p>
          <p className="text-white/50 text-xs mt-0.5">Family-run workshop</p>
        </div>
        <p className="text-white/40 text-sm">
          &copy; 2026 CNC&apos;s Auto Restorations. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            href="#services"
            className="text-white/50 hover:text-white text-sm transition-colors"
          >
            Services
          </a>
          <a
            href="#contact"
            className="text-white/50 hover:text-white text-sm transition-colors"
          >
            Contact
          </a>
          <a
            href="tel:0823454662"
            className="text-white/50 hover:text-white text-sm transition-colors"
          >
            082 345 4662
          </a>
        </div>
      </div>
    </footer>
  );
}
