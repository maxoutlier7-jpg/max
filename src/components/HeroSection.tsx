import {ArrowDownRight, MessageCircle, Scissors, SlidersHorizontal} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {
  BarbershopConfig,
  buildWhatsAppUrl,
  PackageLevel,
} from '../config/barbershopConfig';
import {TiltCard3D} from './TiltCard3D';

interface HeroSectionProps {
  config: BarbershopConfig;
  onOpenCustomizer: () => void;
}

export function HeroSection({config, onOpenCustomizer}: HeroSectionProps) {
  const [selectedTier, setSelectedTier] = useState<PackageLevel>('prata');
  const [heroImgError, setHeroImgError] = useState(false);
  const [toolsImgError, setToolsImgError] = useState(false);

  const activePackage =
    config.packages.find((pkg) => pkg.level === selectedTier) || config.packages[0];

  const primaryWhatsAppUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    activePackage
      ? activePackage.whatsappMessage
      : `Olá! Gostaria de agendar um horário na ${config.brandName}.`,
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-zinc-300/10 bg-[#050507]"
    >
      {/* Imagem arquitetônica de fundo com scrim contrastado */}
      <div className="pointer-events-none absolute inset-0">
        {!heroImgError ? (
          <img
            src={config.heroImageUrl}
            alt={`Interior futurista da ${config.brandName}`}
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="h-full w-full object-cover opacity-42 scale-[1.02]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#0B0B12] via-[#130D24] to-[#050507]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/88 to-[#050507]/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/65" />
        <div className="futuristic-grid-bg absolute inset-0 opacity-65" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Proposta de valor & CTA WhatsApp */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Metadado limpo sem pílulas */}
              <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-zinc-400">
                <span className="text-zinc-200">{config.cityTag}</span>
                <span aria-hidden="true" className="text-[#A855F7]">
                  ·
                </span>
                <span>Agendamento direto no WhatsApp</span>
                {config.isDemoMode && (
                  <>
                    <span aria-hidden="true" className="text-[#A855F7]">
                      ·
                    </span>
                    <span className="text-zinc-300">
                      Modelo Editável (Dados Demonstrativos)
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-display text-balance text-[clamp(2.25rem,4.3vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-white">
                {config.heroTitle}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {config.heroSubtitle}
              </p>

              {/* Ação Primária (WhatsApp) + Secundária */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={primaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-violet-btn inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Agendar pelo WhatsApp
                </a>

                <a
                  href="#servicos"
                  className="silver-hairline-strong inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-100 transition-colors duration-200 hover:bg-white/[0.09] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                >
                  Comparar Bronze, Prata e Ouro
                  <ArrowDownRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Nota transparente do modelo personalizável + botão discreto de edição */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-300/12 pt-5 text-xs text-zinc-400">
              <span>
                {config.isDemoMode
                  ? config.demoBannerText
                  : `Atendimento exclusivo mediante horário marcado · ${config.whatsappDisplay}`}
              </span>
              <button
                type="button"
                onClick={onOpenCustomizer}
                className="inline-flex items-center gap-1.5 font-medium text-zinc-200 transition-colors hover:text-[#C084FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded px-1 py-0.5"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                Personalizar dados do negócio
              </button>
            </div>
          </motion.div>

          {/* Coluna Direita: Painel 3D Futurista com Foto Real de Bancada + Seletor Bronze/Prata/Ouro */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="perspective-stage flex lg:col-span-5"
          >
            <TiltCard3D
              highlightViolet
              maxTilt={5}
              className="flex w-full flex-col justify-between overflow-hidden rounded-2xl silver-hairline-strong bg-[#0B0B10]/95 p-5 shadow-2xl"
            >
              {/* Foto real enviada + overlay escuro */}
              <div className="relative h-52 w-full overflow-hidden rounded-xl silver-hairline bg-[#12121A] sm:h-60">
                {!toolsImgError ? (
                  <img
                    src={config.toolsShowcaseImageUrl}
                    alt="Bancada profissional com tesouras, máquina e navalha de precisão"
                    referrerPolicy="no-referrer"
                    onError={() => setToolsImgError(true)}
                    className="h-full w-full object-cover object-center contrast-110"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14141E] to-[#09090D] text-zinc-400">
                    <Scissors className="h-7 w-7 text-[#A855F7]" />
                    <span className="text-xs">Instrumental de Precisão</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B10] via-[#0B0B10]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-xs">
                  <span className="font-medium text-zinc-100">
                    Três níveis de serviço · Acabamento impecável
                  </span>
                  <span className="font-mono-tabular text-zinc-400">
                    {config.isDemoMode ? 'Exemplo' : 'Ativo'}
                  </span>
                </div>
              </div>

              {/* Seletor interativo Bronze / Prata / Ouro */}
              <div className="mt-5">
                <div
                  role="tablist"
                  aria-label="Prévia dos planos Bronze, Prata e Ouro"
                  className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#050507] p-1 silver-hairline"
                >
                  {config.packages.map((pkg) => {
                    const isSelected = pkg.level === selectedTier;
                    return (
                      <button
                        key={pkg.id}
                        role="tab"
                        aria-selected={isSelected}
                        type="button"
                        onClick={() => setSelectedTier(pkg.level)}
                        className={`min-h-[40px] rounded-lg px-2 text-xs font-semibold capitalize transition-all duration-200 whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#8B5CF6]/22 text-white ring-1 ring-[#A855F7]/60'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {pkg.level}
                      </button>
                    );
                  })}
                </div>

                {activePackage && (
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="font-display text-lg font-semibold text-white">
                        {activePackage.name}
                      </h2>
                      <div className="text-right">
                        <span className="font-mono-tabular text-lg font-semibold text-white">
                          {activePackage.priceDemo}
                        </span>
                        {config.isDemoMode && (
                          <span className="ml-1.5 text-[11px] text-zinc-400">
                            (demo)
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-zinc-300">
                      {activePackage.tagline}
                    </p>

                    <div className="flex items-center justify-between border-t border-zinc-300/10 pt-3 text-xs text-zinc-400">
                      <span className="font-mono-tabular">
                        Duração média: {activePackage.durationMinutes} min
                      </span>
                      <a
                        href={primaryWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#C084FC] transition-colors hover:text-white whitespace-nowrap"
                      >
                        Reservar este plano →
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
