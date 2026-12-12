import {Expand, MessageCircle, Scissors, X} from 'lucide-react';
import {useState} from 'react';
import {
  BarbershopConfig,
  buildWhatsAppUrl,
  GalleryCut,
} from '../config/barbershopConfig';
import {TiltCard3D} from './TiltCard3D';

interface GallerySectionProps {
  config: BarbershopConfig;
}

const GALLERY_FILTERS: {id: 'todos' | GalleryCut['category']; label: string}[] = [
  {id: 'todos', label: 'Todos'},
  {id: 'degrade', label: 'Degradê'},
  {id: 'barba', label: 'Barba & Navalha'},
  {id: 'classico', label: 'Clássico'},
  {id: 'estrutura', label: 'Estrutura'},
];

export function GallerySection({config}: GallerySectionProps) {
  const [filter, setFilter] = useState<'todos' | GalleryCut['category']>('todos');
  const [activeCut, setActiveCut] = useState<GalleryCut | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    filter === 'todos'
      ? config.gallery
      : config.gallery.filter((item) => item.category === filter);

  return (
    <section
      id="galeria"
      className="border-b border-zinc-300/10 bg-[#050507] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              02. Portfólio Visual · Fotografia Editorial
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Galeria de cortes e acabamento
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Referências visuais de cortes, alinhamento de barba e bancada esterilizada.
              Substitua pelas fotos reais dos trabalhos da sua barbearia.
            </p>
          </div>

          {/* Filtros interativos */}
          <div
            role="tablist"
            aria-label="Filtrar galeria de cortes"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#0B0B10] p-1 silver-hairline"
          >
            {GALLERY_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#8B5CF6] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Assimétrico da Galeria */}
        <div className="perspective-stage mt-12 grid gap-6 md:grid-cols-2">
          {filteredItems.map((cut) => {
            const hasFailed = failedImages[cut.id];
            const waUrl = buildWhatsAppUrl(
              config.whatsappNumber,
              `Olá! Vi a referência "${cut.title}" na galeria do site e gostaria de agendar um horário.`,
            );

            return (
              <TiltCard3D
                key={cut.id}
                maxTilt={4}
                className="group overflow-hidden rounded-2xl silver-hairline bg-[#0B0B11]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#12121A]">
                  {!hasFailed ? (
                    <img
                      src={cut.imageUrl}
                      alt={cut.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [cut.id]: true}))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#12121B] to-[#08080C] text-zinc-400">
                      <Scissors className="h-7 w-7 text-[#A855F7]" />
                      <span className="text-xs font-medium">{cut.title}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B11] via-[#0B0B11]/30 to-transparent" />

                  <button
                    type="button"
                    aria-label={`Ampliar foto: ${cut.title}`}
                    onClick={() => setActiveCut(cut)}
                    className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-lg silver-hairline bg-[#050507]/75 text-zinc-200 backdrop-blur-md transition-colors hover:bg-[#8B5CF6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-medium text-[#C084FC]">
                      {cut.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{cut.recommendedTier}</span>
                  </div>

                  <h3 className="font-display mt-2 text-xl font-semibold text-white">
                    {cut.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {cut.description}
                  </p>

                  <div className="mt-5 border-t border-zinc-300/10 pt-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-zinc-100 transition-colors hover:text-[#C084FC] whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                      Quero agendar este estilo pelo WhatsApp
                    </a>
                  </div>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </div>

      {/* Modal Lightbox da Galeria */}
      {activeCut && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCut.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveCut(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl silver-hairline-strong bg-[#0B0B11] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fechar ampliação"
              onClick={() => setActiveCut(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg silver-hairline bg-black/75 text-white hover:bg-[#8B5CF6]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[4/3] w-full bg-[#12121A]">
              <img
                src={activeCut.imageUrl}
                alt={activeCut.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs text-[#C084FC]">
                  {activeCut.categoryLabel} · {activeCut.recommendedTier}
                </p>
                <h3 className="font-display mt-1 text-xl font-bold text-white">
                  {activeCut.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-300">{activeCut.description}</p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  config.whatsappNumber,
                  `Olá! Vi a foto "${activeCut.title}" no site e quero agendar este estilo.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-violet-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Agendar este estilo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
