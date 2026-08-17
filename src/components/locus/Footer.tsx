import { Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { brand, contact, footer, footerNavLinks } from '../../data/locus';
import { WHATSAPP_NUMBER } from '../../lib/links';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto grid w-full min-w-0 max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:gap-x-10 md:px-8">
        <div>
          <p className="font-bold">{brand.name}</p>
          <p className="mt-2 text-sm">{brand.productLine}</p>
          <p className="mt-2 text-sm text-white/80">{brand.tagline}</p>
          <p className="mt-4 text-xs text-white/60">{footer.servicesLine}</p>
        </div>

        <div>
          <h3 className="text-base font-semibold">Navegação</h3>
          <ul className="mt-4 space-y-2">
            {footerNavLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold">Contato</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Mail size={16} aria-hidden />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <MessageCircle size={16} aria-hidden />
                WhatsApp {contact.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-4 pt-1">
              {/* TODO: URLs reais das redes */}
              <a
                href="#"
                aria-label="Instagram da Kondar"
                className="text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Instagram size={18} aria-hidden />
              </a>
              <a
                href="#"
                aria-label="LinkedIn da Kondar"
                className="text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Linkedin size={18} aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-white/80 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {year} Kondar. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            {/* TODO: URLs reais de política de privacidade e cookies */}
            <a
              href="#"
              className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Política de privacidade
            </a>
            <a
              href="#"
              className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
