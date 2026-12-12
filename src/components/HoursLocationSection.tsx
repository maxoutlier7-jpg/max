import {Check, Clock, Copy, ExternalLink, MapPin, MessageCircle} from 'lucide-react';
import {useState} from 'react';
import {BarbershopConfig, buildWhatsAppUrl} from '../config/barbershopConfig';

interface HoursLocationSectionProps {
  config: BarbershopConfig;
}

export function HoursLocationSection({config}: HoursLocationSectionProps) {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${config.addressStreet}, ${config.addressNeighborhood}, ${config.addressCityState} · CEP ${config.addressCep}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const todayIndex = new Date().getDay(); // 0 = Domingo, 1 = Segunda ...
  const dayNamesMap = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado',
  ];
  const todayName = dayNamesMap[todayIndex];

  const whatsappHref = buildWhatsAppUrl(
    config.whatsappNumber,
    `Olá! Gostaria de confirmar a localização e horários da ${config.brandName}.`,
  );

  return (
    <section
      id="localizacao"
      className="border-b border-zinc-300/10 bg-[#050507] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-zinc-400">
            04. Horários & Localização · Dados Demonstrativos
          </p>
          <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Quando estamos abertos e onde nos encontrar
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Horários, endereço e link de mapa prontos para substituir pelas coordenadas
            oficiais da sua barbearia no Google Maps.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Bloco Esquerdo: Horários de Funcionamento */}
          <div className="flex flex-col justify-between rounded-2xl silver-hairline bg-[#0B0B11] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-zinc-300/12 pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-white">
                    Horários de funcionamento
                  </h3>
                </div>
                {config.isDemoMode && (
                  <span className="text-xs text-zinc-400">Exemplo</span>
                )}
              </div>

              <dl className="mt-5 divide-y divide-zinc-300/8">
                {config.openingHours.map((slot) => {
                  const isToday = slot.day
                    .toLowerCase()
                    .startsWith(todayName.toLowerCase());
                  return (
                    <div
                      key={slot.day}
                      className={`flex items-center justify-between gap-4 py-3 text-sm ${
                        isToday ? 'text-white font-semibold' : 'text-zinc-300'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{slot.day}</span>
                        {isToday && (
                          <span className="text-xs font-medium text-[#C084FC]">
                            (Hoje)
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`font-mono-tabular text-right ${
                          slot.isClosed ? 'text-zinc-500' : 'text-zinc-100'
                        }`}
                      >
                        {slot.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="mt-6 border-t border-zinc-300/10 pt-5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-violet-btn flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Consultar encaixe pelo WhatsApp
              </a>
            </div>
          </div>

          {/* Bloco Direito: Endereço + Mapa Vetorial Futurista Interativo */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl silver-hairline bg-[#0B0B11] lg:col-span-7">
            {/* Mapa estilizado escuro com pino de localização */}
            <div className="relative flex min-h-[250px] flex-1 items-center justify-center overflow-hidden border-b border-zinc-300/10 bg-[#07070B] p-6">
              {/* Malha urbana estilizada em SVG (sem inventar mapa falso de terceiros) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 360"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#07070B" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="800" height="360" fill="url(#mapGlow)" />
                <g stroke="rgba(212, 212, 216, 0.12)" strokeWidth="1.2" fill="none">
                  <path d="M0 70 H800 M0 165 H800 M0 260 H800" />
                  <path d="M120 0 V360 M280 0 V360 M450 0 V360 M630 0 V360" />
                  <path
                    d="M40 330 L390 140 L760 40"
                    stroke="rgba(168, 85, 247, 0.35)"
                    strokeWidth="2"
                  />
                  <rect x="296" y="180" width="136" height="65" rx="6" />
                  <rect x="468" y="84" width="142" height="65" rx="6" />
                </g>
              </svg>

              {/* Marcador central da barbearia */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl neon-violet-glow bg-[#0E0E15] text-[#C084FC]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="mt-3 rounded-xl silver-hairline-strong bg-[#050507]/90 px-4 py-2 backdrop-blur-md">
                  <p className="font-display text-sm font-semibold text-white">
                    {config.brandName}
                  </p>
                  <p className="text-xs text-zinc-300">
                    {config.addressStreet} · {config.addressNeighborhood}
                  </p>
                </div>
              </div>
            </div>

            {/* Dados do endereço e ações */}
            <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-end sm:p-8">
              <div>
                <p className="text-xs font-medium text-[#C084FC]">
                  Endereço {config.isDemoMode ? 'Demonstrativo' : 'Oficial'}
                </p>
                <p className="font-display mt-1.5 text-lg font-bold text-white">
                  {config.addressStreet} — {config.addressNeighborhood}
                </p>
                <p className="mt-1 text-sm text-zinc-300">
                  {config.addressCityState} · CEP{' '}
                  <span className="font-mono-tabular">{config.addressCep}</span>
                </p>
                <p className="mt-2 text-xs text-zinc-400">{config.addressReference}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="silver-hairline-strong inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors hover:bg-white/[0.09] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      Copiar endereço
                    </>
                  )}
                </button>

                <a
                  href={config.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="silver-hairline-strong inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#8B5CF6]/18 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8B5CF6]/30 whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                  Abrir no Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
