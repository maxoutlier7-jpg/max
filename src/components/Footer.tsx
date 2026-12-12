import {Download, Instagram, Mail, MapPin, MessageCircle, SlidersHorizontal} from 'lucide-react';
import {BarbershopConfig, buildWhatsAppUrl} from '../config/barbershopConfig';

interface FooterProps {
  config: BarbershopConfig;
  onOpenCustomizer: () => void;
}

export function Footer({config, onOpenCustomizer}: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumber,
    `Olá! Vim pelo site da ${config.brandName} e gostaria de falar com a equipe.`,
  );

  return (
    <footer className="bg-[#050507] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-zinc-300/12 pb-10 md:grid-cols-12">
          {/* Coluna Marca */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {config.brandName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Modelo comercial premium para barbearias brasileiras. Planos Bronze, Prata
              e Ouro pensados para conversão rápida pelo WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenCustomizer}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl silver-hairline-strong bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors hover:bg-white/[0.09] whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                Personalizar este modelo
              </button>
              <a
                href="/barbearia-codigo-fonte.zip"
                download="barbearia-codigo-fonte.zip"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl silver-hairline bg-[#0E0E15] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#A855F7]/60 hover:text-white whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
                Baixar código (.zip)
              </a>
            </div>
          </div>

          {/* Coluna Navegação */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-zinc-300">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="#servicos" className="transition-colors hover:text-white">
                  Planos e Preços
                </a>
              </li>
              <li>
                <a href="#galeria" className="transition-colors hover:text-white">
                  Galeria de Cortes
                </a>
              </li>
              <li>
                <a href="#barbeiros" className="transition-colors hover:text-white">
                  Equipe de Barbeiros
                </a>
              </li>
              <li>
                <a href="#localizacao" className="transition-colors hover:text-white">
                  Horários e Endereço
                </a>
              </li>
              <li>
                <a href="#avaliacoes" className="transition-colors hover:text-white">
                  Avaliações Reais
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna Contatos */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-zinc-300">
              Contatos {config.isDemoMode ? '(Demonstrativos)' : ''}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#C084FC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#A855F7] shrink-0" aria-hidden="true" />
                  <span className="font-mono-tabular">{config.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
                  <span>{config.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
                  <span className="break-all">{config.contactEmail}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-zinc-400">
                <MapPin className="mt-0.5 h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true" />
                <span>
                  {config.addressStreet}, {config.addressNeighborhood} ·{' '}
                  {config.addressCityState}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {config.brandName}.{' '}
            {config.isDemoMode
              ? 'Estrutura demonstrativa pronta para personalização.'
              : 'Todos os direitos reservados.'}
          </p>
          <p>
            {config.addressCityState} · SEO local estruturado (Schema.org HairSalon)
          </p>
        </div>
      </div>
    </footer>
  );
}
