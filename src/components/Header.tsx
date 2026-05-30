import { useEffect, useRef, useState } from 'react';

const links = ['About', 'Skills', 'Projects', 'Contact'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navLinksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav container">
        <a href="#home" className="nav-logo">
          <span className="logo-bracket">[</span>IO<span className="logo-bracket">]</span>
        </a>

        <div className={`nav-links${open ? ' open' : ''}`} ref={navLinksRef}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" onClick={close}>
              {l}
            </a>
          ))}
        </div>

        <a href="mailto:vinceisrael7@gmail.com" className="nav-hire">Hire Me</a>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span style={{ transform: open ? 'translateY(7px) rotate(45deg)' : undefined }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? 'translateY(-7px) rotate(-45deg)' : undefined }} />
        </button>
      </nav>
    </header>
  );
}
