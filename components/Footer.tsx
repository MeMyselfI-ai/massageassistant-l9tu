export default function Footer() {
  return (
    <footer
      className="w-full border-t"
      style={{
        background: "var(--navy)",
        color: "rgba(255,255,255,0.75)",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div className="container-x py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <a href="/" className="flex items-center gap-2">
              <span
                aria-hidden
                className="inline-flex h-8 w-8 items-center justify-center rounded-full"
                style={{ background: "var(--gold)", color: "#1a1a2e" }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 13c2-1 4-1 6 0s4 1 6 0 4-1 4 0" />
                  <path d="M4 17c2-1 4-1 6 0s4 1 6 0 4-1 4 0" />
                  <path d="M4 9c2-1 4-1 6 0s4 1 6 0 4-1 4 0" />
                </svg>
              </span>
              <span className="font-semibold text-white text-lg">
                Massage <span style={{ color: "var(--gold)" }}>Assistant</span>
              </span>
            </a>
            <p className="mt-3 text-sm max-w-md">
              AI-powered virtual receptionist, purpose-built for Australian
              massage therapists and studios.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white">
              How it works
            </a>
            <a href="#pricing" className="hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
            <a
              href="https://virtualassistant.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Book a Demo
            </a>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <span>
            © {new Date().getFullYear()} Massage Assistant. Serving massage
            therapists across Australia.
          </span>
          <span>massageassistant.com.au</span>
        </div>
      </div>
    </footer>
  );
}
