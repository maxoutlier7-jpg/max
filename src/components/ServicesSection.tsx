import {Check, Clock, MessageCircle} from 'lucide-react';
import {useState} from 'react';
import {
  BarbershopConfig,
  buildWhatsAppUrl,
  PackageLevel,
} from '../config/barbershopConfig';
import {TiltCard3D} from './TiltCard3D';

interface ServicesSectionProps {
  config: BarbershopConfig;
}

const LEVEL_STYLES: Record<
  PackageLevel,
  {accentText: string; topBarClass: string; borderClass: string}
> = {
  bronze: {
    accentText: 'text-[#D6A278]',
    topBarClass: 'bg-gradient-to-r from-[#8C5A3C] via-[#D6A278] to-[#8C5A3C]',
    borderClass: 'silver-hairline',
  },
  prata: {
    accentText: 'text-zinc-200',
    topBarClass: 'bg-gradient-to-r from-zinc-500 via-zinc-100 to-zinc-500',
    borderClass: 'silver-hairline-strong',
  },
  ouro: {
    accentText: 'text-[#C084FC]',
    topBarClass: 'bg-gradient-to-r from-[#7C3AED] via-[#E4E4E7] to-[#A855F7]',
    borderClass: 'neon-violet-glow',
  },
};

export function ServicesSection({config}: ServicesSectionProps) {
  const [viewMode, setViewMode] = useState<'packages' | 'individual'>('packages');

  return (
    <section
      id="servicos"
      className="relative border-b border-zinc-300/10 bg-[#08080C] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              01. Modelos de Atendimento · Valores Demonstrativos
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Bronze, Prata ou Ouro: escolha o seu padrão
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Do essencial enxuto ao ritual completo com toalha quente e visagismo. Mesmo o
              modelo mais simples segue o mesmo rigor de acabamento e higiene impecável.
            </p>
          </div>

          {/* Controle segmentado: Pacotes vs Avulsos */}
          <div
            role="tablist"
            aria-label="Alternar entre pacotes e serviços avulsos"
            className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#050507] p-1 silver-hairline shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'packages'}
              onClick={() => setViewMode('packages')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'packages'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Planos Bronze · Prata · Ouro
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'individual'}
              onClick={() => setViewMode('individual')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'individual'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Serviços Avulsos
            </button>
          </div>
        </div>

        {/* Grid dos 3 Modelos (Bronze, Prata, Ouro) */}
        {viewMode === 'packages' ? (
          <div className="perspective-stage mt-12 grid gap-6 lg:grid-cols-3">
            {config.packages.map((pkg) => {
              const style = LEVEL_STYLES[pkg.level] || LEVEL_STYLES.prata;
              const isOuro = pkg.level === 'ouro';
              const waUrl = buildWhatsAppUrl(config.whatsappNumber, pkg.whatsappMessage);

              return (
                <TiltCard3D
                  key={pkg.id}
                  highlightViolet={isOuro || pkg.featured}
                  maxTilt={4}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl bg-[#0E0E15] p-6 ${style.borderClass}`}
                >
                  {/* Filete metálico superior (Bronze / Prata / Ouro+Neon) */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] ${style.topBarClass}`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-semibold ${style.accentText}`}>
                        {pkg.tierLabel}
                      </span>
                      {pkg.featured && (
                        <span className="text-zinc-300 font-medium">Mais escolhido</span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-zinc-300/10 pb-5">
                      <h3 className="font-display text-2xl font-bold text-white">
                        {pkg.name}
                      </h3>
                      <div className="text-right">
                        <div className="font-mono-tabular text-2xl font-bold text-white">
                          {pkg.priceDemo}
                        </div>
                        {config.isDemoMode && (
                          <div className="text-[11px] text-zinc-400">
                            Valor demonstrativo
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {pkg.tagline}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {pkg.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-200"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${style.accentText}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-zinc-300/10 pt-5">
                    <div className="mb-4 flex items-center gap-2 text-xs text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      <span className="font-mono-tabular">
                        Tempo estimado: {pkg.durationMinutes} minutos
                      </span>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                        isOuro || pkg.featured
                          ? 'neon-violet-btn text-white'
                          : 'silver-hairline-strong bg-white/[0.04] text-white hover:bg-white/[0.1]'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Agendar {pkg.name}
                    </a>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        ) : (
          /* Tabela / Cards de Serviços Avulsos */
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {config.services.map((service) => {
              const waUrl = buildWhatsAppUrl(
                config.whatsappNumber,
                `Olá! Gostaria de agendar o serviço *${service.name}* pelo site.`,
              );

              return (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl silver-hairline bg-[#0E0E15] p-6 transition-colors duration-200 hover:border-zinc-300/28"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {service.name}
                      </h3>
                      <span className="font-mono-tabular text-base font-bold text-white shrink-0">
                        {service.priceDemo}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-300/10 pt-4 text-xs">
                    <span className="font-mono-tabular text-zinc-400">
                      {service.durationMinutes} min
                      {config.isDemoMode ? ' · Demo' : ''}
                    </span>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#C084FC] transition-colors hover:text-white whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Agendar
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
