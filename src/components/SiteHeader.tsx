import Link from "next/link";

type SiteHeaderProps = {
  active?: "home" | "about";
};

export function SiteHeader({ active = "home" }: SiteHeaderProps) {
  return (
    <header className="site-header wrap">
      <Link className="wordmark" href="/" aria-label="Michelle Kaplan home">
        michellekaplan<span>.dev</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#playground">Playground</Link>
        <Link href="/#ai-lab">Lab</Link>
        <Link
          href="/about"
          className={active === "about" ? "is-active" : undefined}
          aria-current={active === "about" ? "page" : undefined}
        >
          About
        </Link>
        <Link href="/#archive">Archive</Link>
      </nav>
      <a
        className="github-link"
        href="https://github.com/michellekaplan7"
        aria-label="GitHub profile"
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.77 1.14 2.99 0 4.27-2.6 5.22-5.08 5.49.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      </a>
    </header>
  );
}
