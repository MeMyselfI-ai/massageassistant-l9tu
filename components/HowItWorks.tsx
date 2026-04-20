type Props = { ctaUrl: string };

export default function HowItWorks({ ctaUrl }: Props) {
  const steps = [
    {
      n: "01",
      title: "Tell us about your studio",
      body: "A 20-minute onboarding call. We capture your services, therapists, pricing, session lengths, and studio-specific policies (late arrivals, cancellations, health funds).",
    },
    {
      n: "02",
      title: "We build &amp; train your assistant",
      body: "Your AI receptionist is trained on your tone of voice, connected to your booking platform, and tested end-to-end before it ever answers a real call.",
    },
    {
      n: "03",
      title: "Go live in 7 days",
      body: "Forward your existing number (or we give you a new one). From day one, every enquiry gets answered, booked, and followed up — even at midnight.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="section"
      style={{ background: "var(--navy)", color: "#fff" }}
    >
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-xs uppercase tracking-[0.18em] font-semibold"
            style={{ color: "var(--gold)" }}
          >
            How it works
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
            Live in under <span style={{ color: "var(--gold)" }}>7 days</span>
          </h2>
          <p className="mt-6 text-lg text-white/75">
            No complicated setup. No huge upfront cost. We handle the heavy
            lifting so you can get back on the table.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl p-7 border"
              style={{
                borderColor: "rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <div
                className="text-5xl font-bold"
                style={{ color: "var(--gold)" }}
              >
                {s.n}
              </div>
              <h3
                className="mt-4 text-xl font-semibold"
                dangerouslySetInnerHTML={{ __html: s.title }}
              />
              <p
                className="mt-2 text-white/75 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: s.body }}
              />
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book a Free Demo
          </a>
        </div>
      </div>
    </section>
  );
}
