type Props = { ctaUrl: string };

export default function CTA({ ctaUrl }: Props) {
  return (
    <section className="section" style={{ background: "var(--navy)", color: "#fff" }}>
      <div className="container-x">
        <div
          className="rounded-3xl p-10 md:p-14 text-center border"
          style={{
            background:
              "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02))",
            borderColor: "rgba(201,168,76,0.35)",
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Stop losing clients to <span style={{ color: "var(--gold)" }}>voicemail</span>
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-lg text-white/80">
            Book a free 15-minute demo and hear exactly how your massage
            studio&apos;s AI receptionist will sound, answer, and book — live.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book My Free Demo
            </a>
            <span className="text-sm text-white/60">
              7-day setup · No lock-in · Cancel any time
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
