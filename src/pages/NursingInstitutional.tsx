import { Link } from "react-router-dom";
import { HeartHandshake, Home, ClipboardCheck, MessageCircle, ShieldCheck, CalendarCheck } from "lucide-react";
import { NursingLayout, NursingHeading, NursingFounder, NursingClosing, NursingFaq, NursingQuote } from "@/components/NursingShared";
import about from "@/assets/about-aegis-premium-optimized.webp";
import aboutMobile from "@/assets/about-aegis-premium-mobile.webp";
import { Helmet } from "react-helmet-async";
import { nursingFaqs } from "@/data/nursing";

export function NursingAbout() {
 return <NursingLayout title="Quem somos" path="/quem-somos" description="Conheça a Aegis Care e Cleiton Oliveira. Cuidado de feridas em casa com escuta, técnica e acolhimento." intro="Uma empresa de humanos, para humanos.">
  <section className="py-14 md:py-16"><div className="container-editorial grid md:grid-cols-2 gap-10 items-center"><picture><source type="image/webp" srcSet={`${aboutMobile} 768w, ${about} 1080w`} sizes="(min-width: 768px) 45vw, 90vw" /><img src={about} alt="Pessoa idosa acolhida no próprio lar" loading="lazy" width={1080} height={1200} className="aspect-[4/5] max-h-[530px] w-full object-cover rounded-sm" /></picture><div><NursingHeading eyebrow="Nossa essência" title="O cuidado encontra um lugar de afeto: a sua casa." /><div className="space-y-5 text-muted-foreground prose-justified"><p>A Aegis Care foi criada com foco no atendimento domiciliar. Acreditamos que o cuidado no próprio lar, acompanhado das pessoas que se ama, favorece conexões, carinho e acolhimento.</p><p>Levamos avaliação de feridas e curativos de enfermagem até o paciente. Mais do que realizar um procedimento, queremos escutar, explicar e construir um plano que respeite a vida que acontece ali.</p><p>Nosso foco é a casa. Quando necessário, o atendimento também pode acontecer em hospitais e residenciais, conforme disponibilidade e autorização da instituição.</p></div></div></div></section>
  <section className="bg-petroleum text-petroleum-foreground py-14"><div className="container-editorial grid md:grid-cols-3 gap-8">{[[HeartHandshake,"Acolher","Respeitar sua história, suas escolhas e as pessoas que caminham com você."],[ClipboardCheck,"Cuidar com critério","Avaliar antes de planejar e acompanhar as necessidades de cada pessoa."],[MessageCircle,"Orientar com clareza","Explicar o cuidado, combinar as visitas e manter a família informada."]].map(([Icon,title,text])=>{const Mark=Icon as typeof Home;return <div key={String(title)}><Mark className="text-care-accent size-7 mb-5" /><h2 className="text-2xl text-petroleum-foreground mb-3">{String(title)}</h2><p>{String(text)}</p></div>;})}</div></section>
  <NursingFounder detailed /><NursingClosing />
 </NursingLayout>;
}

export function NursingDifferences() {
 const differences = [
  { icon: Home, title: "O cuidado vai até você", text: "Você recebe avaliação e curativos no conforto de casa, sem precisar se deslocar para cada atendimento." },
  { icon: HeartHandshake, title: "A pessoa antes do procedimento", text: "Escutamos suas preocupações, respeitamos sua autonomia e acolhemos quem participa do cuidado." },
  { icon: ClipboardCheck, title: "Um plano, não uma rotina imposta", text: "A primeira avaliação orienta o plano de atendimento. A frequência das visitas é acordada conforme a necessidade." },
  { icon: MessageCircle, title: "Orientação para a família", text: "Explicamos os cuidados entre as visitas, o que observar e quando buscar avaliação profissional." },
  { icon: ShieldCheck, title: "Transparência desde a conversa", text: "Os cuidados propostos, os materiais e os valores são apresentados antes da aprovação." },
  { icon: CalendarCheck, title: "Acompanhamento individualizado", text: "A evolução é observada e o plano pode ser ajustado. Não prometemos prazos de cura ou resultados iguais para todos." },
 ];
 return <NursingLayout title="Diferenciais" path="/diferenciais" description="Avaliação individual, conforto em casa e orientação para a família. Conheça a forma de cuidar da Aegis Care." intro="Técnica para cuidar da ferida. Presença para acolher a pessoa."><section className="py-14 md:py-16"><div className="container-editorial grid md:grid-cols-2 gap-x-16 gap-y-10">{differences.map(d=><article key={d.title} className="border-t border-border pt-6"><d.icon className="size-7 text-emerald mb-4" /><h2 className="text-2xl mb-4">{d.title}</h2><p className="text-muted-foreground prose-justified">{d.text}</p></article>)}</div></section><section className="py-12 bg-care-surface"><div className="container-editorial flex flex-col md:flex-row gap-6 justify-between items-start"><div><h2 className="text-2xl mb-4">Em casa, no hospital ou no residencial.</h2><p className="text-muted-foreground max-w-2xl">Atendemos São Paulo capital, ABC e Grande São Paulo. Em instituições, o atendimento depende também de autorização e das orientações da equipe responsável.</p></div><NursingQuote /></div></section><NursingClosing /></NursingLayout>;
}

export function NursingFaqPage() {
 const schema = {"@context":"https://schema.org","@type":"FAQPage","@id":"https://www.aegiscare.com.br/faq#faq",mainEntity:nursingFaqs.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))};
 return <NursingLayout title="Perguntas frequentes" path="/faq" description="Tire dúvidas sobre avaliação de feridas, frequência das visitas, materiais, orçamento e atendimento em São Paulo, ABC e Grande São Paulo." intro="Clareza para decidir. Tranquilidade para começar."><Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet><section className="py-12 md:py-16"><div className="container-editorial max-w-5xl"><NursingFaq /><p className="mt-8 text-muted-foreground">Não encontrou sua dúvida? <Link to="/contato" className="text-emerald underline">Converse com a Aegis Care.</Link></p></div></section><NursingClosing /></NursingLayout>;
}
