import {Menu, MessageCircle, X} from 'lucide-react';
import {useState} from 'react';
import {buildWhatsAppUrl} from '../config/barbershopConfig';

interface NavbarProps {
  brandName: string;
  whatsappNumber: string;
}

const NAV_LINKS = [
  {label: 'Planos', href: '#servicos'},
  {label: 'Galeria', href: '#galeria'},
  {label: 'Barbeiros', href: '#barbeiros'},
  {label: 'Horários', href: '#localizacao'},
  {label: 'Avaliações', href: '#avaliacoes'},
];

export function Navbar({brandName, whatsappNumber}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    `Olá! Vim pelo site da ${brandName} e gostaria de agendar um horário.`,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-300/12 bg-[#050507]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Wordmark único (sem subtextos ou badges no cabeçalho) */}
        <a
          href="#inicio"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded"
        >
          {brandName}
        </a>

        {/* Zona 2: Links de navegação concisos em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#A855F7] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal única */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-violet-btn hidden sm:inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Agendar WhatsApp
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg silver-hairline bg-[#111118] text-zinc-200 transition-colors hover:text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      {mobileOpen && (
        <div className="border-t border-zinc-300/10 bg-[#08080C] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação móvel">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="neon-violet-btn mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Agendar pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
