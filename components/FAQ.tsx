export default function FAQ() {
  const faqs = [
    {
      q: "Is Massage Assistant suitable for solo massage therapists?",
      a: "Absolutely. Whether you're a solo remedial massage therapist renting a room, or running a multi-therapist studio, Massage Assistant scales with you. Many of our clients start as sole operators and add more therapists later.",
    },
    {
      q: "Does it integrate with my existing booking software?",
      a: "Yes. Massage Assistant integrates with popular Australian booking platforms including Cliniko, Timely, Pabau, Power Diary, and Google Calendar. We handle the integration for you during onboarding.",
    },
    {
      q: "Can it handle health fund, rebate, and HICAPS questions?",
      a: "Yes. The AI receptionist can answer routine questions about rebates, provider numbers, and HICAPS availability, and forwards anything complex to you via SMS or email.",
    },
    {
      q: "What happens if a client wants to speak to a real person?",
      a: "Your choice. The AI can either book them in, take a detailed message, or transfer to you (or a backup number) in real time. Nothing slips through the cracks.",
    },
    {
      q: "Will clients know they're speaking to an AI?",
      a: "We're transparent by design. The assistant introduces itself clearly but sounds natural, warm, and studio-appropriate — not robotic. Most clients simply experience a calm, attentive receptionist.",
    },
    {
      q: "How long does setup take?",
      a: "Most massage studios are live within 7 days. Onboarding is a 20-minute call, we configure and train the assistant, then you approve everything before it goes live.",
    },
    {
      q: "Is there a contract?",
      a: "No lock-in contracts. Month-to-month pricing. Cancel any time if it isn't saving you money.",
    },
  ];

  return (
    <section id="faq" className="section" style={{ background: "var(--soft)" }}>
      <div className="container-x max-w-3xl">
        <div className="text-center">
          <p
            className="text-xs uppercase tracking-[0.18em] font-semibold"
            style={{ color: "var(--gold-dark)" }}
          >
            FAQ
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight gold-underline">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={i}
              className="group rounded-xl bg-white p-5 border"
              style={{ borderColor: "var(--border)" }}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-[1.05rem] list-none">
                <span>{f.q}</span>
                <span
                  className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-transform group-open:rotate-45"
                  style={{ background: "var(--gold)", color: "#1a1a2e" }}
                  aria-hidden
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
