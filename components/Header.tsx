type Props = { ctaUrl: string };

export default function Header({ ctaUrl }: Props) {
  return (
    <header
      className="w-full"
      style={{ background: "var(--navy)", color: "#fff" }}
    >
      <div className="container-x flex items-center justify-between py-4">
        <a href="/" className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-flex h-9 w-9 items-center justify-center rounded-full"
            style={{ background: "var(--gold)", color: "#1a1a2e" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M4 13c2-1 4-1 6 0s4 1 6 0 4-1 4 0" />
              <path d="M4 17c2-1 4-1 6 0s4 1 6 0 4-1 4 0" />
              <path d="M4 9c2-1 4-1 6 0s4 1 6 0 4-1 4 0" />
            </svg>
          </span>
          <span className="font-semibold tracking-tight text-lg">
            Massage <span style={{ color: "var(--gold)" }}>Assistant</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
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
        </nav>
        <a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ padding: "0.6rem 1.1rem", fontSize: "0.9rem" }}
        >
          Book a Demo
        </a>
      </div>
    </header>
  );
}
