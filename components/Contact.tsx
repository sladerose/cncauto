"use client";

import { FormEvent, useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setStatus(res.ok ? "success" : "error");
  }

  const inputClass =
    "w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground text-sm placeholder:text-muted focus:outline-none focus:border-accent transition-colors";

  return (
    <section id="contact" className="py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">
            Get In Touch
          </p>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Let&apos;s get your car looking great
          </h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Call us, email us, or fill in the form. We&apos;re easy to reach and
            quick to respond.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="space-y-5 mb-10">
              <a
                href="tel:0823454662"
                className="flex items-center gap-4 group bg-card border border-border rounded-2xl p-5 hover:border-accent/40 hover:shadow-sm transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center flex-shrink-0 text-accent">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wide mb-0.5">
                    Call Us
                  </p>
                  <p className="text-foreground font-semibold">082 345 4662</p>
                </div>
              </a>

              <a
                href="mailto:cxavier@polka.co.za"
                className="flex items-center gap-4 group bg-card border border-border rounded-2xl p-5 hover:border-accent/40 hover:shadow-sm transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center flex-shrink-0 text-accent">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wide mb-0.5">
                    Email Us
                  </p>
                  <p className="text-foreground font-semibold">
                    cxavier@polka.co.za
                  </p>
                </div>
              </a>
            </div>

            <div className="bg-accent rounded-2xl p-6 text-white">
              <p className="font-semibold text-lg mb-1">Not sure where to start?</p>
              <p className="text-white/80 text-sm leading-relaxed">
                Just give us a call. We&apos;re happy to talk through what your car
                needs, with no obligation.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-6">Send us a message</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-1.5">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="082 000 0000"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-muted mb-1.5">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className={inputClass}
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1.5">Tell us about your car</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className={inputClass}
                placeholder="e.g. 2019 Toyota Corolla, dent on the front left door..."
              />
            </div>
            {status === "success" ? (
              <div className="w-full bg-green-50 border border-green-200 text-green-800 text-sm font-medium py-3.5 rounded-xl text-center">
                Message sent. Carlos will be in touch shortly.
              </div>
            ) : (
              <>
                {status === "error" && (
                  <p className="text-sm text-red-600">Something went wrong. Please try again or call us directly.</p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-accent hover:bg-accent-dark disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors"
                >
                  {status === "sending" ? "Sending..." : "Send Enquiry"}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
