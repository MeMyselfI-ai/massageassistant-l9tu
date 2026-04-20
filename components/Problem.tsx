export default function Problem() {
  const pains = [
    {
      title: "Missed calls = missed clients",
      body: "Most massage enquiries come in when you're hands-on with a client. Every unanswered call is lost revenue walking to the next studio down the road.",
    },
    {
      title: "No-shows &amp; last-minute cancellations",
      body: "Empty slots crush your day. Without a front desk chasing reminders and filling cancellations, your diary slowly leaks income.",
    },
    {
      title: "Admin eats your evenings",
      body: "Rebooking clients, confirming appointments, answering rebate questions — it drains the hours you should be spending on yourself or your business.",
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
            The Problem
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight gold-underline">
            Massage therapists lose thousands every month to the phone
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            You trained in massage therapy — not in running a call centre.
            But the reality is: if you can&apos;t pick up, your clients don&apos;t wait.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pains.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl bg-white p-7 shadow-sm border"
              style={{ borderColor: "var(--border)" }}
            >
              <div
                className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: "rgba(201,168,76,0.15)", color: "var(--gold-dark)" }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h3
                className="text-lg font-semibold"
                dangerouslySetInnerHTML={{ __html: p.title }}
              />
              <p
                className="mt-2 text-gray-600 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: p.body }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
