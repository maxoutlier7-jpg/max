import {MessageCircle, Plus, Scissors, User} from 'lucide-react';
import {useState} from 'react';
import {BarbershopConfig, buildWhatsAppUrl} from '../config/barbershopConfig';
import {TiltCard3D} from './TiltCard3D';

interface BarbersSectionProps {
  config: BarbershopConfig;
  onOpenCustomizer: () => void;
}

export function BarbersSection({config, onOpenCustomizer}: BarbersSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="barbeiros"
      className="border-b border-zinc-300/10 bg-[#08080C] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-zinc-400">
            03. Equipe de Especialistas · Perfis Demonstrativos
          </p>
          <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Escolha quem vai assinar o seu corte
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Cada barbeiro pode ter foto, especialidades e mensagem direta para agendamento
            no WhatsApp. Edite os nomes e perfis facilmente para sua equipe real.
          </p>
        </div>

        <div className="perspective-stage mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {config.barbers.map((barber) => {
            const hasFailed = failedImages[barber.id];
            const waUrl = buildWhatsAppUrl(
              config.whatsappNumber,
              barber.whatsappGreeting,
            );

            return (
              <TiltCard3D
                key={barber.id}
                maxTilt={4}
                className="flex flex-col justify-between overflow-hidden rounded-2xl silver-hairline bg-[#0E0E15]"
              >
                <div>
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#13131D]">
                    {!hasFailed ? (
                      <img
                        src={barber.imageUrl}
                        alt={`Retrato de ${barber.name}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [barber.id]: true}))
                        }
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-[#161622] to-[#0B0B11] text-zinc-400">
                        <User className="h-10 w-10 text-[#A855F7]" />
                        <span className="text-xs">{barber.name}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E15] via-[#0E0E15]/20 to-transparent" />
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-medium text-[#C084FC]">
                      {barber.role}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-bold text-white">
                      {barber.name}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      {barber.experienceLabel}
                    </p>

                    {/* Especialidades sem caixas/pílulas */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-200">
                      {barber.specialties.map((spec, idx) => (
                        <span key={spec} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-[#A855F7]">
                              ·
                            </span>
                          )}
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {barber.bio}
                    </p>
                  </div>
                </div>

                <div className="border-t border-zinc-300/10 p-6 pt-4">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="silver-hairline-strong flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#8B5CF6] hover:border-[#8B5CF6] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Agendar com {barber.name.split(' ')[0]}
                  </a>
                </div>
              </TiltCard3D>
            );
          })}

          {/* Terceiro card arquitetônico para demonstrar escalabilidade / adição de profissional */}
          <TiltCard3D
            maxTilt={4}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-zinc-300/22 bg-[#0B0B11] p-6"
          >
            <div>
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-xl silver-hairline bg-gradient-to-br from-[#11111A] via-[#0A0A0F] to-[#150F24] p-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl silver-hairline-strong bg-[#050507] text-[#C084FC]">
                  <Scissors className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="font-display mt-5 text-lg font-semibold text-white">
                  Espaço para mais profissionais
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-400">
                  Adicione quantos barbeiros sua unidade tiver — com foto real,
                  especialidade e link individual de agendamento.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenCustomizer}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl silver-hairline-strong bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-zinc-100 transition-colors hover:bg-white/[0.08] whitespace-nowrap"
              >
                <Plus className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                Personalizar equipe no modelo
              </button>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
