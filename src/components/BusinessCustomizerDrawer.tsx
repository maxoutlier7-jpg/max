import {Check, Copy, Download, RotateCcw, Trash2, X} from 'lucide-react';
import {useState} from 'react';
import {BarbershopConfig, ReviewItem} from '../config/barbershopConfig';

export type CustomizerTab = 'brand' | 'pricing' | 'reviews';

interface BusinessCustomizerDrawerProps {
  isOpen: boolean;
  initialTab: CustomizerTab;
  config: BarbershopConfig;
  onChange: (next: BarbershopConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function BusinessCustomizerDrawer({
  isOpen,
  initialTab,
  config,
  onChange,
  onReset,
  onClose,
}: BusinessCustomizerDrawerProps) {
  const [tab, setTab] = useState<CustomizerTab>(initialTab);
  const [copiedJson, setCopiedJson] = useState(false);

  // Estado do formulário para adicionar avaliação real
  const [authorName, setAuthorName] = useState('');
  const [serviceTag, setServiceTag] = useState('Plano Prata');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  if (!isOpen) return null;

  const updateField = <K extends keyof BarbershopConfig>(
    key: K,
    value: BarbershopConfig[K],
  ) => {
    onChange({...config, [key]: value});
  };

  const updatePackagePrice = (id: string, priceDemo: string) => {
    onChange({
      ...config,
      packages: config.packages.map((pkg) =>
        pkg.id === id ? {...pkg, priceDemo} : pkg,
      ),
    });
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      setReviewError('Preencha o nome do cliente e o depoimento real.');
      return;
    }
    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      authorName: authorName.trim(),
      serviceTag: serviceTag.trim() || 'Atendimento',
      dateLabel: new Intl.DateTimeFormat('pt-BR', {
        month: 'short',
        year: 'numeric',
      }).format(new Date()),
      rating,
      comment: comment.trim(),
    };
    onChange({...config, reviews: [newReview, ...config.reviews]});
    setAuthorName('');
    setComment('');
    setReviewError('');
  };

  const handleRemoveReview = (id: string) => {
    onChange({
      ...config,
      reviews: config.reviews.filter((rev) => rev.id !== id),
    });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2400);
    } catch {
      setCopiedJson(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar dados da barbearia"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-zinc-300/15 bg-[#0A0A0F] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho do Painel */}
        <div className="flex items-center justify-between border-b border-zinc-300/12 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Personalizar Barbearia
            </h2>
            <p className="text-xs text-zinc-400">
              Edite ao vivo ou copie o JSON para{' '}
              <code className="font-mono-tabular text-zinc-300">barbershopConfig.ts</code>
            </p>
          </div>
          <button
            type="button"
            aria-label="Fechar editor"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg silver-hairline bg-white/[0.04] text-zinc-300 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Abas do Editor */}
        <div className="grid grid-cols-3 gap-1 border-b border-zinc-300/12 bg-[#050507] p-2">
          {[
            {id: 'brand' as const, label: 'Marca & WhatsApp'},
            {id: 'pricing' as const, label: 'Planos & Local'},
            {id: 'reviews' as const, label: 'Avaliações'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[38px] rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Conteúdo com rolagem */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {tab === 'brand' && (
            <>
              <label className="flex items-center justify-between gap-3 rounded-xl silver-hairline bg-[#101018] p-4">
                <div>
                  <span className="block text-sm font-semibold text-white">
                    Exibir avisos de modelo demonstrativo
                  </span>
                  <span className="text-xs text-zinc-400">
                    Desative após inserir os dados reais da sua barbearia
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={config.isDemoMode}
                  onChange={(e) => updateField('isDemoMode', e.target.checked)}
                  className="h-5 w-5 accent-[#8B5CF6]"
                />
              </label>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Nome da barbearia
                </label>
                <input
                  type="text"
                  value={config.brandName}
                  onChange={(e) => updateField('brandName', e.target.value)}
                  className="mt-1.5 w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Cidade / Bairro (SEO Local)
                </label>
                <input
                  type="text"
                  value={config.cityTag}
                  onChange={(e) => updateField('cityTag', e.target.value)}
                  className="mt-1.5 w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  WhatsApp (apenas números com 55 + DDD)
                </label>
                <input
                  type="text"
                  value={config.whatsappNumber}
                  onChange={(e) => updateField('whatsappNumber', e.target.value)}
                  placeholder="5511999999999"
                  className="font-mono-tabular mt-1.5 w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Telefone exibido no site
                </label>
                <input
                  type="text"
                  value={config.whatsappDisplay}
                  onChange={(e) => updateField('whatsappDisplay', e.target.value)}
                  className="mt-1.5 w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Instagram
                </label>
                <input
                  type="text"
                  value={config.instagramHandle}
                  onChange={(e) => updateField('instagramHandle', e.target.value)}
                  className="mt-1.5 w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
              </div>
            </>
          )}

          {tab === 'pricing' && (
            <>
              <div className="space-y-3">
                <h3 className="text-xs font-semibold tracking-wide text-zinc-300">
                  Preços dos Planos (Bronze, Prata e Ouro)
                </h3>
                {config.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex items-center justify-between gap-4 rounded-xl silver-hairline bg-[#101018] p-3.5"
                  >
                    <span className="text-sm font-medium text-white">{pkg.name}</span>
                    <input
                      type="text"
                      value={pkg.priceDemo}
                      onChange={(e) => updatePackagePrice(pkg.id, e.target.value)}
                      className="font-mono-tabular w-32 rounded-lg silver-hairline bg-[#050507] px-3 py-1.5 text-right text-sm text-white focus:border-[#A855F7] focus:outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-zinc-300/12 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-zinc-300">
                  Endereço e Mapa
                </h3>
                <input
                  type="text"
                  value={config.addressStreet}
                  onChange={(e) => updateField('addressStreet', e.target.value)}
                  placeholder="Rua e número"
                  className="w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={config.addressNeighborhood}
                    onChange={(e) => updateField('addressNeighborhood', e.target.value)}
                    placeholder="Bairro"
                    className="w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={config.addressCityState}
                    onChange={(e) => updateField('addressCityState', e.target.value)}
                    placeholder="Cidade / UF"
                    className="w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                  />
                </div>
                <input
                  type="url"
                  value={config.googleMapsUrl}
                  onChange={(e) => updateField('googleMapsUrl', e.target.value)}
                  placeholder="Link do Google Maps"
                  className="w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
              </div>
            </>
          )}

          {tab === 'reviews' && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  Link oficial de avaliações no Google (opcional)
                </label>
                <input
                  type="url"
                  value={config.googleReviewsUrl}
                  onChange={(e) => updateField('googleReviewsUrl', e.target.value)}
                  placeholder="https://g.page/r/..."
                  className="mt-1.5 w-full rounded-xl silver-hairline bg-[#050507] px-3.5 py-2.5 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
              </div>

              <form
                onSubmit={handleAddReview}
                className="space-y-3 rounded-xl silver-hairline bg-[#101018] p-4"
              >
                <h3 className="text-xs font-semibold text-white">
                  Inserir avaliação real fornecida por cliente
                </h3>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Nome completo do cliente"
                  className="w-full rounded-lg silver-hairline bg-[#050507] px-3 py-2 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={serviceTag}
                    onChange={(e) => setServiceTag(e.target.value)}
                    placeholder="Serviço realizado"
                    className="w-full rounded-lg silver-hairline bg-[#050507] px-3 py-2 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                  />
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full rounded-lg silver-hairline bg-[#050507] px-3 py-2 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                  >
                    <option value={5}>5 estrelas</option>
                    <option value={4}>4 estrelas</option>
                    <option value={3}>3 estrelas</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Texto exato da avaliação real do cliente..."
                  className="w-full rounded-lg silver-hairline bg-[#050507] px-3 py-2 text-sm text-white focus:border-[#A855F7] focus:outline-none"
                />
                {reviewError && (
                  <p className="text-xs text-rose-400">{reviewError}</p>
                )}
                <button
                  type="submit"
                  className="neon-violet-btn min-h-[40px] w-full rounded-lg px-4 py-2 text-xs font-semibold text-white"
                >
                  Adicionar avaliação real
                </button>
              </form>

              {config.reviews.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-zinc-400">
                    Avaliações cadastradas ({config.reviews.length})
                  </p>
                  {config.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="flex items-start justify-between gap-3 rounded-xl silver-hairline bg-[#050507] p-3"
                    >
                      <div className="text-xs">
                        <p className="font-semibold text-white">{rev.authorName}</p>
                        <p className="mt-0.5 text-zinc-400 line-clamp-2">
                          {rev.comment}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remover avaliação de ${rev.authorName}`}
                        onClick={() => handleRemoveReview(rev.id)}
                        className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Rodapé do Drawer */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-zinc-300/12 bg-[#050507] px-6 py-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg silver-hairline px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Restaurar
          </button>
          <div className="flex items-center gap-2">
            <a
              href="/barbearia-codigo-fonte.zip"
              download="barbearia-codigo-fonte.zip"
              className="silver-hairline-strong inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-zinc-100 hover:bg-white/[0.1] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
              Baixar .zip
            </a>
            <button
              type="button"
              onClick={handleCopyJson}
              className="silver-hairline-strong inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#8B5CF6]/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#8B5CF6]/35 whitespace-nowrap"
            >
              {copiedJson ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                  JSON copiado
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                  Copiar JSON
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
