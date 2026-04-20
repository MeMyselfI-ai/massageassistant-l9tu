type Props = { ctaUrl: string };

export default function Pricing({ ctaUrl }: Props) {
  const tiers = [
    {
      name: "Solo Therapist",
      price: "$249",
      cadence: "/ month",
      blurb: "Perfect for sole-operator remedial or relaxation massage therapists.",
      features: [
        "Up to 150 AI-handled calls / month",
        "24/7 bookings &amp; reminders",
        "SMS confirmations",
        "1 booking platform integration",
        "Email support",
      ],
      featured: false,
    },
    {
      name: "Studio",
      price: "$449",
      cadence: "/ month",
      blurb: "For multi-therapist studios and wellness clinics. Most popular choice.",
      features: [
        "Up to 500 AI-handled calls / month",
        "Smart cancellation fill &amp; waitlist",
        "Custom voice &amp; brand persona",
        "Rebate &amp; HICAPS Q&amp;A",
        "Priority onboarding &amp; support",
      ],
      featured: true,
    },
    {
      name: "Multi-Site",
      price: "Custom",
      cadence: "",
      blurb: "For networks and franchises with 3+ massage locations.",
      features: [
        "Unlimited AI-handled calls",
        "Multi-location routing",
        "Dedicated account manager",
        "Custom integrations",
        "Quarterly strategy reviews",
      ],
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="section">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-xs uppercase tracking-[0.18em] font-semibold"
            style={{ color: "var(--gold-dark)" }}
          >
            Pricing
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight gold-underline">
            Less than one missed booking a week
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Flat monthly pricing. No per-call fees, no lock-in, cancel anytime.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl p-8 border ${t.featured ? "shadow-xl" : "shadow-sm"}`}
              style={{
                borderColor: t.featured ? "var(--gold)" : "var(--border)",
                background: t.featured ? "var(--navy)" : "#fff",
                color: t.featured ? "#fff" : "inherit",
              }}
            >
              {t.featured && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold"
                  style={{ background: "var(--gold)", color: "#1a1a2e" }}
                >
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-xl font-semibold">{t.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-bold">{t.price}</span>
                <span
                  className="pb-1 text-sm"
                  style={{ color: t.featured ? "rgba(255,255,255,0.7)" : "#6b7280" }}
                >
                  {t.cadence}
                </span>
              </div>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: t.featured ? "rgba(255,255,255,0.8)" : "#4b5563" }}
              >
                {t.blurb}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ color: "var(--gold)", flexShrink: 0, marginTop: 1 }}
                      aria-hidden
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span dangerouslySetInnerHTML={{ __html: f }} />
                  </li>
                ))}
              </ul>
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={t.featured ? "btn-primary" : "btn-outline"}
                style={{
                  marginTop: "2rem",
                  width: "100%",
                  ...(t.featured
                    ? {}
                    : {
                        background: "var(--navy)",
                        color: "#fff",
                        borderColor: "var(--navy)",
                      }),
                }}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
