function CarArtwork() {
  return (
    <svg
      viewBox="0 0 560 240"
      fill="none"
      className="w-full max-w-lg"
      aria-hidden="true"
    >
      {/* Body */}
      <path
        d="M30 165 L30 145 Q80 55 170 48 L370 48 Q470 48 530 135 L530 165 Z"
        fill="#dc2626"
        fillOpacity="0.12"
      />
      {/* Cabin roof */}
      <path
        d="M155 145 L185 72 Q210 54 240 52 L310 52 Q345 52 370 68 L410 145 Z"
        fill="#dc2626"
        fillOpacity="0.18"
      />
      {/* Window highlight */}
      <path
        d="M168 138 L194 78 Q215 62 244 60 L306 60 Q337 60 358 76 L393 138 Z"
        fill="white"
        fillOpacity="0.18"
      />
      {/* Hood line */}
      <path
        d="M30 145 Q80 145 155 145"
        stroke="#dc2626"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      {/* Trunk line */}
      <path
        d="M410 145 Q480 145 530 145"
        stroke="#dc2626"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      {/* Front wheel arch */}
      <path
        d="M70 165 Q70 132 105 132 Q140 132 140 165"
        fill="#dc2626"
        fillOpacity="0.2"
      />
      {/* Rear wheel arch */}
      <path
        d="M400 165 Q400 132 435 132 Q470 132 470 165"
        fill="#dc2626"
        fillOpacity="0.2"
      />
      {/* Front wheel */}
      <circle cx="105" cy="172" r="34" fill="#dc2626" fillOpacity="0.18" />
      <circle cx="105" cy="172" r="20" fill="#dc2626" fillOpacity="0.22" />
      <circle cx="105" cy="172" r="8" fill="#dc2626" fillOpacity="0.35" />
      {/* Rear wheel */}
      <circle cx="435" cy="172" r="34" fill="#dc2626" fillOpacity="0.18" />
      <circle cx="435" cy="172" r="20" fill="#dc2626" fillOpacity="0.22" />
      <circle cx="435" cy="172" r="8" fill="#dc2626" fillOpacity="0.35" />
      {/* Ground line */}
      <line
        x1="0"
        y1="207"
        x2="560"
        y2="207"
        stroke="#e2d5c8"
        strokeWidth="2"
      />
      {/* Shadow under car */}
      <ellipse
        cx="280"
        cy="208"
        rx="220"
        ry="8"
        fill="#dc2626"
        fillOpacity="0.06"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-background pt-16 overflow-hidden"
    >
      {/* Warm gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 60% 40%, #fde8d8 0%, #faf8f4 60%)",
          }}
        />
      </div>

      {/* Floating blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-8 w-72 h-72 rounded-full bg-accent/8 blur-3xl animate-float"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute bottom-32 left-8 w-56 h-56 rounded-full bg-orange-200/40 blur-3xl animate-float-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-40 h-40 rounded-full bg-accent/5 blur-2xl animate-float-fast"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, #e2d5c8 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <div
              className="inline-flex items-center gap-2 bg-accent-light border border-accent/20 text-accent text-xs font-semibold px-4 py-2 rounded-full mb-8 animate-fade-up"
              style={{ animationDelay: "100ms" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
              Family-Run Workshop
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-up"
              style={{ animationDelay: "250ms" }}
            >
              We treat every car<br />
              like it&apos;s{" "}
              <span className="text-accent">our own</span>
            </h1>

            <p
              className="text-xl text-muted max-w-md mb-10 leading-relaxed animate-fade-up"
              style={{ animationDelay: "400ms" }}
            >
              Panel beating, dent repair, and vehicle refinishing done right.
              Bring us your car &mdash; we&apos;ll bring back your smile.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up"
              style={{ animationDelay: "550ms" }}
            >
              <a
                href="#services"
                className="bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-center"
              >
                See What We Do
              </a>
              <a
                href="#contact"
                className="border-2 border-border hover:border-accent/50 text-foreground font-semibold px-8 py-3.5 rounded-xl transition-colors text-center"
              >
                Get a Free Quote
              </a>
            </div>

            <div
              className="flex flex-wrap gap-6 text-sm text-muted animate-fade-up"
              style={{ animationDelay: "650ms" }}
            >
              {["Quality guaranteed", "Fast turnaround", "Honest pricing"].map(
                (t) => (
                  <div key={t} className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-accent flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {t}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Car artwork */}
          <div
            className="hidden lg:flex items-center justify-center animate-fade-up"
            style={{ animationDelay: "300ms" }}
          >
            <div className="relative w-full">
              <div className="animate-float-slow">
                <CarArtwork />
              </div>
              {/* Floating badge: "Panel Beating" */}
              <div
                className="absolute top-4 right-4 bg-card border border-border rounded-xl px-4 py-3 shadow-md animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <p className="text-xs text-muted">Speciality</p>
                <p className="font-semibold text-foreground text-sm">
                  Panel Beating
                </p>
              </div>
              {/* Floating badge: "Est. Cape Town" */}
              <div
                className="absolute bottom-12 left-0 bg-accent rounded-xl px-4 py-3 shadow-md animate-float-fast"
                style={{ animationDelay: "1.5s" }}
              >
                <p className="text-xs text-white/70">Based in</p>
                <p className="font-semibold text-white text-sm">
                  South Africa
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
