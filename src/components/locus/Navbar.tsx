import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brand, navLinks, waMessages } from '../../data/locus';
import { waLink } from '../../lib/links';
import { btnPrimary, btnPrimaryCompact } from './Section';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const diagnosticoHref = waLink(waMessages.diagnostico);
  const solid = scrolled || open;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 ${
        solid ? 'border-b border-line bg-white/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#inicio"
          className="leading-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={close}
        >
          <span className="block font-bold">{brand.name}</span>
          <span className="block text-[11px] text-primary-light">{brand.product}</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-primary-light transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={diagnosticoHref}
            target="_blank"
            rel="noopener noreferrer"
            className={btnPrimaryCompact}
          >
            Solicitar diagnóstico
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-primary lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white lg:hidden"
          style={{ top: headerRef.current?.offsetHeight ?? 72 }}
        >
          <nav className="divide-y divide-line px-5" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-4 text-base font-medium text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onClick={close}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="px-5 pt-6 pb-8">
            <a
              href={diagnosticoHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnPrimary}
              onClick={close}
            >
              Solicitar diagnóstico
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
