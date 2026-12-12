import {ExternalLink, MessageSquarePlus, ShieldCheck, Star} from 'lucide-react';
import {BarbershopConfig} from '../config/barbershopConfig';

interface ReviewsSectionProps {
  config: BarbershopConfig;
  onOpenReviewsEditor: () => void;
}

export function ReviewsSection({config, onOpenReviewsEditor}: ReviewsSectionProps) {
  const hasRealReviews = config.reviews.length > 0;

  return (
    <section
      id="avaliacoes"
      className="border-b border-zinc-300/10 bg-[#08080C] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              05. Prova Social Transparente
            </p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Avaliações reais de clientes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Este modelo não fabrica notas nem depoimentos fictícios. As avaliações
              aparecem aqui somente quando fornecidas pelo proprietário ou integradas ao
              link oficial do Google.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {config.googleReviewsUrl && (
              <a
                href={config.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="silver-hairline-strong inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.09] whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                Ver avaliações no Google
              </a>
            )}
            <button
              type="button"
              onClick={onOpenReviewsEditor}
              className="silver-hairline-strong inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#8B5CF6]/16 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8B5CF6]/30 whitespace-nowrap"
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
              {hasRealReviews ? 'Gerenciar avaliações' : 'Adicionar avaliação real'}
            </button>
          </div>
        </div>

        {hasRealReviews ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {config.reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl silver-hairline bg-[#0E0E15] p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#C084FC]"
                    aria-label={`${review.rating} de 5 estrelas`}
                  >
                    {Array.from({length: 5}).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? 'fill-[#A855F7] text-[#A855F7]'
                            : 'text-zinc-700'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-200">
                    “{review.comment}”
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-300/10 pt-4 text-xs">
                  <p className="font-semibold text-white">{review.authorName}</p>
                  <p className="mt-0.5 text-zinc-400">
                    {review.serviceTag} · {review.dateLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl silver-hairline bg-[#0E0E15] p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl silver-hairline-strong bg-[#050507] text-[#C084FC]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Nenhuma avaliação fictícia exibida
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-300">
                    Por padrão, a lista de avaliações começa vazia para preservar a
                    credibilidade do seu negócio. Quando tiver depoimentos reais do
                    Google ou clientes, clique em “Adicionar avaliação real” ou edite{' '}
                    <code className="font-mono-tabular text-xs text-zinc-200">
                      src/config/barbershopConfig.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
