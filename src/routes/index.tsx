import { createFileRoute } from "@tanstack/react-router";
import {
  Users, HandHeart, PlusCircle, FileSearch, BarChart3,
  ShieldCheck, BadgeCheck, Handshake, Phone, Mail, Instagram,
  MapPin, Globe, MessageCircle, Quote, Menu,
} from "lucide-react";
import samuelHero from "@/assets/samuel-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SM Assessoria Previdenciária | Samuel Muniz — Aposentadorias INSS SP" },
      { name: "description", content: "Assessoria previdenciária humanizada em São Paulo. Aposentadorias, LOAS/BPC, auxílios e revisão de benefícios. Fale com Samuel Muniz." },
    ],
  }),
  component: Index,
});

const WHATSAPP = "https://wa.me/5511941890406?text=Ol%C3%A1%2C%20gostaria%20de%20uma%20consulta%20previdenci%C3%A1ria";

const services = [
  { icon: Users, title: "Aposentadorias", desc: "Análise completa do seu histórico contributivo para garantir a melhor regra de aposentadoria." },
  { icon: HandHeart, title: "LOAS / BPC", desc: "Benefício assistencial para idosos e pessoas com deficiência em situação de vulnerabilidade." },
  { icon: PlusCircle, title: "Auxílios Previdenciários", desc: "Auxílio-doença, acidente, reclusão e demais benefícios temporários junto ao INSS." },
  { icon: FileSearch, title: "Revisão de Benefícios", desc: "Revisamos benefícios já concedidos para corrigir valores e recuperar atrasados." },
  { icon: BarChart3, title: "Planejamento Previdenciário", desc: "Estratégia personalizada para você se aposentar no momento certo e com o melhor valor." },
];

const pillars = [
  { icon: ShieldCheck, title: "Atendimento humanizado", desc: "Acolhimento e escuta em cada etapa do seu processo." },
  { icon: BadgeCheck, title: "Transparência e ética", desc: "Compromisso real com você, sem promessas vazias." },
  { icon: Handshake, title: "Soluções seguras", desc: "Tranquilidade para o seu presente e para o seu futuro." },
];

const testimonials = [
  { name: "Maria Aparecida, 67", text: "Tentei sozinha durante meses e fui negada. Com o Samuel, em poucas semanas tive minha aposentadoria aprovada. Atendimento de outro nível." },
  { name: "José Carlos, 58", text: "Explicaram cada passo com paciência. Senti confiança do começo ao fim. Recomendo de olhos fechados." },
  { name: "Lúcia Ferreira, 72", text: "Consegui meu BPC depois de muito tempo. A equipe é humana, ética e realmente se importa." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-navy-deep/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full border-2 border-gold flex items-center justify-center font-display font-bold text-gold text-lg">SM</div>
            <div className="leading-tight">
              <div className="font-display font-bold tracking-wide">SAMUEL MUNIZ</div>
              <div className="text-[10px] tracking-[0.25em] text-gold">ASSESSORIA PREVIDENCIÁRIA</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#sobre" className="hover:text-gold transition">Sobre</a>
            <a href="#servicos" className="hover:text-gold transition">Serviços</a>
            <a href="#depoimentos" className="hover:text-gold transition">Depoimentos</a>
            <a href="#contato" className="hover:text-gold transition">Contato</a>
          </nav>
          <a href={WHATSAPP} target="_blank" rel="noopener" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-navy-deep font-semibold text-sm hover:opacity-90 transition shadow-[var(--shadow-gold)]">
            <MessageCircle className="w-4 h-4" /> Fale conosco
          </a>
          <Menu className="md:hidden w-6 h-6 text-gold" />
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none select-none flex items-center justify-center">
          <span className="font-display font-black text-[28rem] text-gold leading-none">SM</span>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-gold text-sm tracking-[0.3em] mb-4">OLÁ, EU SOU</div>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[0.95]">
              SAMUEL<br />
              <span className="text-gold">MUNIZ</span>
            </h1>
            <div className="mt-4 inline-block border-y border-gold/40 py-2 px-1 text-xs md:text-sm tracking-[0.35em] text-foreground/90">
              ASSESSOR PREVIDENCIÁRIO
            </div>
            <p className="mt-8 text-lg md:text-xl text-foreground/85 max-w-xl leading-relaxed">
              Meu propósito é <span className="text-gold font-semibold">transformar informação em segurança</span> e garantir que você tenha acesso ao que é <span className="text-gold font-semibold">seu por direito</span>.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gold text-navy-deep font-semibold hover:opacity-90 transition shadow-[var(--shadow-gold)]">
                <MessageCircle className="w-5 h-5" /> Agendar consulta gratuita
              </a>
              <a href="#servicos" className="inline-flex items-center px-7 py-4 rounded-full border border-gold/60 text-gold hover:bg-gold/10 transition">
                Ver serviços
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gold/10 rounded-3xl blur-2xl" />
            <img
              src={samuelHero}
              alt="Samuel Muniz, Assessor Previdenciário"
              width={1024}
              height={1280}
              className="relative rounded-2xl border border-gold/30 shadow-2xl object-cover w-full aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-24 bg-navy">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="text-gold text-sm tracking-[0.3em] mb-4">SOBRE NÓS</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Informação que vira <span className="text-gold">segurança</span>.
          </h2>
          <p className="mt-8 text-lg text-foreground/80 leading-relaxed">
            A <strong>SM Assessoria Previdenciária</strong> nasceu para descomplicar a relação entre o cidadão e o INSS. Em São Paulo e em todo o Brasil, conduzimos cada cliente — do primeiro atendimento à concessão do benefício — com técnica, ética e, acima de tudo, humanidade.
          </p>
          <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
            Acreditamos que cada história contributiva merece atenção dedicada. Por isso, analisamos seu caso com profundidade e construímos a melhor estratégia para você se aposentar com tranquilidade ou receber o benefício a que tem direito.
          </p>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-8 rounded-2xl border border-gold/20 bg-card text-left">
                <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
                <p className="text-foreground/75 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 bg-navy-deep">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <div className="text-gold text-sm tracking-[0.3em] mb-4">COMO POSSO TE AJUDAR</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Soluções completas em <span className="text-gold">direito previdenciário</span>.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group p-8 rounded-2xl border border-border bg-card hover:border-gold/60 transition-all hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition">
                  <Icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">{title}</h3>
                <p className="text-foreground/75 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-navy-deep font-semibold hover:opacity-90 transition shadow-[var(--shadow-gold)]">
              <MessageCircle className="w-5 h-5" /> Solicitar orçamento sem compromisso
            </a>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-24 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-gold text-sm tracking-[0.3em] mb-4">QUEM CONFIA</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Histórias de quem conquistou <span className="text-gold">o seu direito</span>.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="p-8 rounded-2xl border border-gold/20 bg-card">
                <Quote className="w-8 h-8 text-gold mb-4" />
                <blockquote className="text-foreground/85 leading-relaxed italic">"{t.text}"</blockquote>
                <figcaption className="mt-6 pt-6 border-t border-border text-sm font-semibold text-gold">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contato" className="py-24 bg-navy-deep border-t border-gold/20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Fale comigo e saiba como posso <span className="text-gold">te ajudar</span>.
            </h2>
            <p className="mt-4 text-foreground/75 text-lg">Atendimento presencial em São Paulo e online em todo o Brasil.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <a href={WHATSAPP} target="_blank" rel="noopener" className="flex items-center gap-4 p-6 rounded-2xl border border-gold/30 bg-card hover:border-gold transition">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-navy-deep" />
              </div>
              <div>
                <div className="text-xs tracking-widest text-gold">WHATSAPP</div>
                <div className="font-semibold">11 94189-0406</div>
              </div>
            </a>
            <a href="mailto:ap.previsassessoria@gmail.com" className="flex items-center gap-4 p-6 rounded-2xl border border-gold/30 bg-card hover:border-gold transition">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-navy-deep" />
              </div>
              <div className="min-w-0">
                <div className="text-xs tracking-widest text-gold">E-MAIL</div>
                <div className="font-semibold truncate">ap.previsassessoria@gmail.com</div>
              </div>
            </a>
            <a href="https://instagram.com/previdencia.sm" target="_blank" rel="noopener" className="flex items-center gap-4 p-6 rounded-2xl border border-gold/30 bg-card hover:border-gold transition">
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5 text-navy-deep" />
              </div>
              <div>
                <div className="text-xs tracking-widest text-gold">INSTAGRAM</div>
                <div className="font-semibold">@previdencia.sm</div>
              </div>
            </a>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-5 rounded-xl border border-border">
              <MapPin className="w-5 h-5 text-gold shrink-0" />
              <div>
                <div className="text-xs tracking-widest text-gold">ATENDIMENTO PRESENCIAL</div>
                <div className="font-semibold">Em São Paulo</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-5 rounded-xl border border-border">
              <Globe className="w-5 h-5 text-gold shrink-0" />
              <div>
                <div className="text-xs tracking-widest text-gold">ATENDIMENTO ONLINE</div>
                <div className="font-semibold">Em todo o Brasil</div>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <a href={WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gold text-navy-deep font-bold text-lg hover:opacity-90 transition shadow-[var(--shadow-gold)]">
              <MessageCircle className="w-6 h-6" /> Fale comigo agora
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-deep border-t border-border py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold font-bold text-sm">SM</div>
            <span>© {new Date().getFullYear()} SM Assessoria Previdenciária. Todos os direitos reservados.</span>
          </div>
          <div className="flex gap-6">
            <a href="#sobre" className="hover:text-gold transition">Sobre</a>
            <a href="#servicos" className="hover:text-gold transition">Serviços</a>
            <a href="#contato" className="hover:text-gold transition">Contato</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href={WHATSAPP} target="_blank" rel="noopener" aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-[var(--shadow-gold)] hover:scale-105 transition">
        <MessageCircle className="w-7 h-7 text-navy-deep" />
      </a>
    </div>
  );
}
