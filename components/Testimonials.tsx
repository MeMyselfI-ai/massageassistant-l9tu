export default function Testimonials() {
  const reviews = [
    {
      name: "Sophie Hartley",
      studio: "Hartley Massage Studio, Sydney",
      quote:
        "We used to lose 15-20 enquiries a week to voicemail. Since switching to Massage Assistant, our diary is running at 94% capacity — and I haven't answered an after-hours call in months.",
      initials: "SH",
    },
    {
      name: "Ben Crawford",
      studio: "Crawford Remedial Massage, Perth",
      quote:
        "As a solo remedial therapist, I can't stop mid-treatment to pick up the phone. Massage Assistant books my clients, handles rebate questions, and even reschedules when a regular can't make it. It pays for itself every single week.",
      initials: "BC",
    },
    {
      name: "Tina Walsh",
      studio: "Walsh Massage & Wellness, Melbourne",
      quote:
        "I was nervous about using AI — I thought clients would hate it. They love it. It's polite, patient, and never rushes them. My repeat booking rate is up 22% since we went live.",
      initials: "TW",
    },
    {
      name: "Jake Porter",
      studio: "Porter Massage, Brisbane",
      quote:
        "Cancellations used to ruin my week. Now when someone pulls out at 7am, the slot is usually filled from the waitlist before I even finish my coffee. Genuinely game-changing for a small studio.",
      initials: "JP",
    },
  ];

  return (
    <section className="section" style={{ background: "var(--soft)" }}>
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-xs uppercase tracking-[0.18em] font-semibold"
            style={{ color: "var(--gold-dark)" }}
          >
            Trusted by Massage Studios Across Australia
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight gold-underline">
            What our massage therapists say
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="rounded-2xl bg-white p-7 border shadow-sm"
              style={{ borderColor: "var(--border)" }}
            >
              <div
                className="flex gap-1 mb-4"
                style={{ color: "var(--gold)" }}
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-[1.05rem] leading-relaxed text-gray-800">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full font-semibold"
                  style={{
                    background: "var(--navy)",
                    color: "var(--gold)",
                  }}
                >
                  {r.initials}
                </span>
                <span>
                  <span className="block font-semibold">{r.name}</span>
                  <span className="block text-sm text-gray-500">
                    {r.studio}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
