type Props = { ctaUrl: string };

export default function Hero({ ctaUrl }: Props) {
  return (
    <section
      className="w-full"
      style={{ background: "var(--navy)", color: "#fff" }}
    >
      <div className="container-x py-20 md:py-28 text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs font-medium"
          style={{ color: "var(--gold)" }}
        >
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--gold)" }}
          />
          Built in Australia for Massage Therapists
        </span>
        <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
          AI Receptionist for Massage Therapists <br className="hidden md:block" />
          and{" "}
          <span style={{ color: "var(--gold)" }}>Massage Studios</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-white/80 leading-relaxed">
          Answer every call, book every client, and fill every cancellation —
          24 hours a day. Massage Assistant is the virtual receptionist
          purpose-built for remedial, sports, and relaxation massage studios
          across Australia.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book a Free Demo
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 12h14" />
              <path d="m13 5 7 7-7 7" />
            </svg>
          </a>
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            See Pricing
          </a>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 text-sm text-white/70">
          <div className="flex items-center gap-2">
            <Check /> No front-desk staff needed
          </div>
          <div className="flex items-center gap-2">
            <Check /> 24/7 bookings &amp; reminders
          </div>
          <div className="flex items-center gap-2">
            <Check /> Integrates with Cliniko, Timely &amp; more
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <span
      aria-hidden
      className="inline-flex h-5 w-5 items-center justify-center rounded-full"
      style={{ background: "var(--gold)", color: "#1a1a2e" }}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}
