/**
 * Autoria: Lucas Bohrer (2026) — esboço conceito de prospecção.
 * Uso comercial somente mediante contrato com o autor.
 */
import {
  ArrowUpRight,
  CalendarCheck,
  Coffee,
  Crown,
  Gem,
  Glasses,
  MapPin,
  MessageCircle,
  Scissors,
  Shirt,
  Sparkles,
  UsersRound,
  Watch,
} from "lucide-react";
import Counters from "@/components/Counters";
import Experience from "@/components/Experience";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HoursBoard from "@/components/HoursBoard";
import InstagramIcon from "@/components/InstagramIcon";
import PawnMark from "@/components/PawnMark";
import Reveal from "@/components/Reveal";
import { business, storeItems } from "@/data/site";

const marqueeItems = [
  "Low fade",
  "Mid fade",
  "High fade",
  "Taper",
  "Barba alinhada",
  "Freestyle",
  "Flat top",
  "Mullet",
  "Moicano",
  "Café e resenha",
];

const pillars = [
  {
    icon: Scissors,
    title: "Régua sem pressa",
    copy: "O corte começa na conversa: altura do degradê, desenho da barba e o que combina com o seu rosto.",
  },
  {
    icon: Coffee,
    title: "Café e resenha",
    copy: "A cadeira é só parte do ritual. A casa também é ponto de encontro, conversa e pausa no dia.",
  },
  {
    icon: UsersRound,
    title: "Todas as gerações",
    copy: "Do corte infantil ao clássico de sempre, cada idade encontra seu lugar no tabuleiro.",
  },
  {
    icon: Crown,
    title: "Padrão Patriarca",
    copy: "O nome mudou, a essência continua. O nível é que subiu — e aparece em cada acabamento.",
  },
];

function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative overflow-hidden border-y border-[#c79a4b]/25 bg-[#c79a4b] py-3 text-[#100d0a]" aria-label="Estilos e serviços da Patriarca">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center" aria-hidden={half === 1}>
            {row.map((item, index) => (
              <span key={`${half}-${item}-${index}`} className="flex items-center whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.18em]">
                <span className="px-5">{item}</span>
                <PawnMark className="h-5 w-4 shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const whatsappHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Fala, Patriarca! Quero agendar um horário.",
  )}`;
  const routeHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    "Fala, Patriarca! Pode me passar o endereço certinho e uma referência para chegar aí?",
  )}`;

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />

        <section id="casa" className="texture-grain relative overflow-hidden bg-[#17120e] py-24 sm:py-32">
          <div
            className="font-display pointer-events-none absolute right-[-0.08em] top-8 select-none text-[clamp(7rem,18vw,17rem)] font-bold leading-none text-[#f3e9d7]/[0.035]"
            aria-hidden="true"
          >
            8+
          </div>
          <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
              <Reveal>
                <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#c79a4b]">
                  <span className="h-px w-10 bg-[#c79a4b]" /> A casa
                </p>
                <h2 className="font-display text-[clamp(2.7rem,6vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.025em] text-[#f3e9d7]">
                  A essência continua.
                  <span className="block text-[#e7c987]">O nível mudou.</span>
                </h2>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#cfbfa4]">
                  A Patriarca nasceu de uma história construída cadeira após cadeira em
                  Estância Velha. Depois de mais de 8 anos como Brutus, a casa assumiu um
                  novo nome sem apagar o caminho: virou Patriarca, com a mesma essência e
                  um padrão ainda mais alto.
                </p>
                <blockquote className="mt-9 border-l-2 border-[#c79a4b] pl-6">
                  <p className="font-display text-3xl font-semibold leading-snug text-[#f3e9d7]">
                    “Há mais de 8 anos cuidando de você.”
                  </p>
                  <cite className="mt-3 block text-sm not-italic text-[#8f806c]">
                    — frase da casa, direto da bio da Patriarca
                  </cite>
                </blockquote>
              </Reveal>

              <Reveal delay={0.12} className="self-end">
                <Counters />
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-10 inline-flex min-h-12 items-center gap-3 border border-[#c79a4b]/40 px-5 font-semibold text-[#f3e9d7] transition hover:border-[#c79a4b] hover:bg-[#c79a4b]/10"
                >
                  <InstagramIcon className="size-5 text-[#e7c987]" aria-hidden="true" />
                  {business.instagramHandle}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </Reveal>
            </div>

            <div className="mt-20 grid border border-white/10 md:grid-cols-2 xl:grid-cols-4">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={index * 0.07} className="h-full">
                    <article className="group h-full border-b border-white/10 p-7 transition-colors duration-300 hover:bg-[#261a12] md:border-r xl:border-b-0">
                      <div className="flex items-center justify-between">
                        <span className="grid size-12 place-items-center border border-[#c79a4b]/35 text-[#e7c987] transition duration-300 group-hover:-rotate-6 group-hover:bg-[#c79a4b] group-hover:text-[#100d0a]">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-bold tracking-[0.24em] text-[#6f604c]">0{index + 1}</span>
                      </div>
                      <h3 className="font-display mt-7 text-2xl font-bold text-[#f3e9d7]">{pillar.title}</h3>
                      <p className="mt-3 leading-relaxed text-[#a99578]">{pillar.copy}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <Experience />

        <section id="loja" className="texture-grain relative overflow-hidden bg-[#f3e9d7] pb-20 pt-24 text-[#17120e] sm:pb-24 sm:pt-32">
          <div className="checker-strip absolute inset-x-0 top-0 h-5" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <Reveal>
                <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#8a6425]">
                  <span className="h-px w-10 bg-[#8a6425]" /> Além da cadeira
                </p>
                <h2 className="font-display text-[clamp(2.7rem,6vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.025em]">
                  Use
                  <span className="block text-[#64251b]">Patriarca.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5f5040]">
                  O estilo não termina quando você levanta da cadeira. A loja da casa leva
                  a identidade da Patriarca para a rua, com peças e acessórios para compor
                  a sua melhor versão todos os dias.
                </p>
                <a
                  href={business.storeInstagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-8 inline-flex min-h-14 items-center gap-3 bg-[#17120e] px-6 font-bold text-[#f3e9d7] transition hover:-translate-y-0.5 hover:bg-[#64251b]"
                >
                  <InstagramIcon className="size-5" aria-hidden="true" />
                  Ver a loja {business.storeHandle}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </Reveal>

              <div className="grid gap-3 sm:grid-cols-2">
                {storeItems.map((item, index) => {
                  const ItemIcon = [Shirt, Glasses, Gem, Watch, Sparkles][index] ?? Shirt;
                  return (
                  <Reveal key={item} delay={index * 0.06} className={index === 0 ? "sm:col-span-2" : ""}>
                    <a
                      href={business.storeInstagram}
                      target="_blank"
                      rel="noreferrer"
                      className={`group relative flex min-h-36 overflow-hidden border border-[#17120e]/15 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(23,18,14,.16)] ${
                        index === 0
                          ? "bg-[#17120e] text-[#f3e9d7]"
                          : index % 2
                            ? "bg-[#e7dcc6]"
                            : "bg-white/35"
                      }`}
                    >
                      <ItemIcon
                        className={`absolute -bottom-8 -right-5 size-36 rotate-[-10deg] transition duration-500 group-hover:rotate-0 group-hover:scale-110 ${
                          index === 0 ? "text-[#c79a4b]/25" : "text-[#64251b]/12"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="relative self-end">
                        <span className={`text-xs font-bold uppercase tracking-[0.24em] ${index === 0 ? "text-[#e7c987]" : "text-[#8a6425]"}`}>
                          Use Patriarca
                        </span>
                        <span className="font-display mt-2 block text-4xl font-bold">{item}</span>
                      </span>
                      <ArrowUpRight className="absolute right-5 top-5 size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                    </a>
                  </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="horarios" className="texture-grain relative overflow-hidden bg-[#100d0a] py-24 sm:py-32">
          <div className="absolute right-[-12rem] top-[-10rem] size-[32rem] rounded-full bg-[#c79a4b]/12 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
            <Reveal>
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#c79a4b]">
                <span className="h-px w-10 bg-[#c79a4b]" /> Horários e chegada
              </p>
              <h2 className="font-display text-[clamp(2.7rem,6vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.025em] text-[#f3e9d7]">
                A casa tem hora.
                <span className="block text-[#e7c987]">Você tem vez.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#b9a98f]">
                De segunda a sábado, a Patriarca recebe quem quer sair da cadeira com a
                régua em dia. Escolha seu movimento e confirme pelo WhatsApp.
              </p>

              <div className="mt-9 space-y-4">
                <div className="flex items-start gap-4 border border-white/10 bg-white/[0.035] p-5">
                  <MapPin className="mt-1 size-6 shrink-0 text-[#e7c987]" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-[#f3e9d7]">Estância Velha · RS</h3>
                    <p className="mt-1 leading-relaxed text-[#a99578]">
                      Peça o endereço certinho e uma referência de chegada direto para a casa.
                    </p>
                    <a href={routeHref} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-[#e7c987] underline decoration-[#c79a4b]/60 underline-offset-4">
                      Pedir endereço no WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 border border-white/10 bg-white/[0.035] p-5">
                  <MessageCircle className="mt-1 size-6 shrink-0 text-[#e7c987]" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-[#f3e9d7]">{business.whatsappDisplay}</h3>
                    <p className="mt-1 leading-relaxed text-[#a99578]">
                      Agendamento, dúvidas sobre serviços e Programa de Assinaturas.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="self-center">
              <HoursBoard />
            </Reveal>
          </div>
        </section>

        <section className="texture-grain relative overflow-hidden bg-[#64251b] py-24 text-center sm:py-32">
          <div className="checker-strip absolute inset-x-0 top-0 h-6 opacity-90" aria-hidden="true" />
          <PawnMark className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] -translate-x-1/2 -translate-y-1/2 text-[#f3e9d7]/[0.07]" />
          <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <Sparkles className="mx-auto size-7 text-[#e7c987]" aria-hidden="true" />
              <h2 className="font-display mt-6 text-[clamp(3rem,8vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-[#f3e9d7]">
                Sua vez
                <span className="block text-[#e7c987]">no tabuleiro.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#e4cdbd]">
                Escolha o serviço, monte a preferência de horário e deixe a Patriarca
                cuidar do resto.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="#agendar"
                  className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#f3e9d7] px-7 font-bold text-[#64251b] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <CalendarCheck className="size-5" aria-hidden="true" />
                  Montar meu horário
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-3 border border-[#f3e9d7]/45 px-7 font-bold text-[#f3e9d7] transition hover:bg-white/10"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  Chamar no WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#c79a4b]/20 bg-[#100d0a] pb-28 pt-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center border border-[#c79a4b]/45 text-[#e7c987]">
              <PawnMark className="h-7 w-6" />
            </span>
            <span>
              <span className="font-display block font-bold tracking-[0.18em] text-[#f3e9d7]">PATRIARCA</span>
              <span className="text-xs tracking-[0.28em] text-[#8f806c]">BARBEARIA · ESTÂNCIA VELHA</span>
            </span>
          </a>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#b9a98f]" aria-label="Links do rodapé">
            <a className="hover:text-[#e7c987]" href="#servicos">Serviços</a>
            <a className="hover:text-[#e7c987]" href="#estilos">Estilos</a>
            <a className="hover:text-[#e7c987]" href="#agendar">Agendar</a>
            <a className="hover:text-[#e7c987]" href={business.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a className="hover:text-[#e7c987]" href={business.storeInstagram} target="_blank" rel="noreferrer">Use Patriarca</a>
          </nav>
          <p className="max-w-xs text-xs leading-relaxed text-[#776851] lg:pr-14">
            Conceito digital criado para apresentação. Horários e disponibilidade devem ser confirmados com a casa.
          </p>
        </div>
      </footer>

      <FloatingWhatsApp />
    </>
  );
}
