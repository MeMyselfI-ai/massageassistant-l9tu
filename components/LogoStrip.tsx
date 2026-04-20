export default function LogoStrip() {
  const tools = [
    "Cliniko",
    "Timely",
    "Pabau",
    "Power Diary",
    "HICAPS",
    "Google Calendar",
  ];
  return (
    <section className="w-full border-b" style={{ borderColor: "var(--border)" }}>
      <div className="container-x py-10">
        <p className="text-center text-xs uppercase tracking-[0.18em] text-gray-500">
          Works seamlessly with the tools your studio already uses
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {tools.map((t) => (
            <span
              key={t}
              className="text-base md:text-lg font-semibold text-gray-400 tracking-tight"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
