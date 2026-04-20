export default function Features() {
  const features = [
    {
      title: "24/7 Booking Line",
      body: "Clients can book a remedial, deep tissue, or relaxation massage at 6am or 11pm. Your AI receptionist never sleeps, never takes a sick day, and never says \"we're closed\".",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      title: "Smart Cancellation Fill",
      body: "When a client cancels, the system automatically contacts your waitlist and fills the slot — often before you even notice the gap.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
          <polyline points="21 3 21 8 16 8" />
        </svg>
      ),
    },
    {
      title: "SMS &amp; Email Reminders",
      body: "Automated confirmations and gentle reminders cut no-shows by up to 70%. Personalised, branded, and in your voice.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      title: "Handles Rebate &amp; HICAPS Queries",
      body: "Trained on Australian private health fund questions. It answers common rebate, provider number, and HICAPS enquiries so you don&apos;t have to.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      ),
    },
    {
      title: "Real Massage Vocabulary",
      body: "Knows the difference between deep tissue, trigger point, lymphatic drainage, and pregnancy massage — and books the right session length and therapist.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M14 9V5a3 3 0 0 0-6 0v4" />
          <rect x="3" y="9" width="18" height="12" rx="2" />
        </svg>
      ),
    },
    {
      title: "One Calm, Consistent Voice",
      body: "Warm, professional, and perfectly on-brand for a wellness studio. Clients never feel like they&apos;re talking to a robot — they feel looked after.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="section">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-xs uppercase tracking-[0.18em] font-semibold"
            style={{ color: "var(--gold-dark)" }}
          >
            Features
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight gold-underline">
            Everything a massage studio front desk does — automated
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Built from the ground up for remedial massage therapists, mobile
            therapists, and multi-room studios.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl p-7 border bg-white hover:shadow-md transition-shadow"
              style={{ borderColor: "var(--border)" }}
            >
              <div
                className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ background: "var(--navy)", color: "var(--gold)" }}
              >
                {f.icon}
              </div>
              <h3
                className="text-lg font-semibold"
                dangerouslySetInnerHTML={{ __html: f.title }}
              />
              <p
                className="mt-2 text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: f.body }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
