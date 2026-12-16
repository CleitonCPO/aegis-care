import { Link } from "react-router-dom";
import { HeartHandshake, Home, ClipboardCheck, MessageCircle, ShieldCheck, CalendarCheck } from "lucide-react";
import { NursingLayout, NursingHeading, NursingFounder, NursingClosing, NursingFaq, NursingQuote } from "@/components/NursingShared";
import { Helmet } from "react-helmet-async";
import { nursingFaqs } from "@/data/nursing";

export function NursingAbout() {
 return <NursingLayout title="Quem somos" path="/quem-somos" description="Conheça a Aegis Care e Cleiton Oliveira. Cuidado de feridas em casa com escuta, técnica e acolhimento." intro="Uma empresa de humanos, para humanos.">
  <section className="care-section"><div className="container-editorial grid md:grid-cols-2 gap-8 lg:gap-16"><NursingHeading eyebrow="NOSSA ESSÊNCIA" title="Há um cuidado que só a presença pode oferecer." /><div className="space-y-5 text-sm text-muted-foreground"><p>A Aegis Care nasceu para levar enfermagem e cuidado de feridas ao lugar onde a vida acontece: a sua casa. Perto de quem você ama, com respeito à sua rotina.</p><p>Avaliamos, planejamos e cuidamos. Mas também escutamos, explicamos e acolhemos. Porque receber um curativo é, antes de tudo, ser cuidado por alguém.</p><p>Também atendemos em hospitais e residenciais, conforme disponibilidade e autorização da instituição.</p></div></div></section>
  <section className="care-section bg-petroleum text-petroleum-foreground"><div className="container-editorial"><span className="text-care-accent text-xs block mb-9">O QUE NOS MOVE</span><div className="grid md:grid-cols-3 gap-9">{[[HeartHandshake,"Acolher","Respeito à sua história e às suas escolhas."],[ClipboardCheck,"Cuidar com critério","Avaliação individual antes de cada plano."],[MessageCircle,"Orientar com clareza","Você e sua família fazem parte do cuidado."]].map(([Icon,title,text])=>{const Mark=Icon as typeof Home;return <div key={String(title)} className="border-t border-care-accent/30 pt-6"><Mark className="text-care-accent size-6 mb-5" strokeWidth={1.25} /><h2 className="text-3xl mb-4">{String(title)}</h2><p className="text-sm">{String(text)}</p></div>;})}</div></div></section>
  <NursingFounder detailed /><NursingClosing />
 </NursingLayout>;
}
export function NursingDifferences() {
 const differences = [
  { icon: Home, title: "No seu lugar", text: "Avaliação e curativos no conforto da sua casa. Sem deslocamento a cada visita." },
  { icon: HeartHandshake, title: "Você vem primeiro", text: "Escuta, respeito à autonomia e acolhimento para quem participa do cuidado." },
  { icon: ClipboardCheck, title: "Um plano só seu", text: "Frequência de visitas e curativos definida na primeira avaliação, conforme a necessidade." },
  { icon: MessageCircle, title: "Família orientada", text: "Clareza sobre os cuidados entre as visitas e os sinais que merecem atenção." },
  { icon: ShieldCheck, title: "Tudo combinado", text: "Cuidados, materiais e valores apresentados antes da aprovação." },
  { icon: CalendarCheck, title: "Cuidado que acompanha", text: "Reavaliação do plano conforme a evolução, sem promessas de prazos de cura." },
 ];
 return <NursingLayout title="Nossa forma de cuidar" path="/diferenciais" description="Avaliação individual, conforto em casa e orientação para a família. Conheça a forma de cuidar da Aegis Care." intro="Conhecimento para tratar. Sensibilidade para estar presente."><section className="care-section"><div className="container-editorial grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">{differences.map((d,i)=><article key={d.title} className="border-t border-border pt-6"><div className="flex items-center justify-between mb-5"><d.icon className="size-6 text-emerald" strokeWidth={1.25} /><span className="text-xs text-muted-foreground">0{i+1}</span></div><h2 className="text-3xl mb-4">{d.title}</h2><p className="text-muted-foreground text-sm">{d.text}</p></article>)}</div></section><section className="care-section bg-care-surface"><div className="container-editorial grid md:grid-cols-2 gap-8 items-center"><NursingHeading eyebrow="ONDE ESTAMOS" title="O foco é a sua casa. O cuidado pode ir além." /><div><p className="text-sm text-muted-foreground mb-6">São Paulo capital, ABC e Grande São Paulo. Também podemos atender no hospital ou residencial, mediante autorização da instituição.</p><NursingQuote /></div></div></section><NursingClosing /></NursingLayout>;
}
export function NursingFaqPage() {
 const schema = {"@context":"https://schema.org","@type":"FAQPage","@id":"https://www.aegiscare.com.br/faq#faq",mainEntity:nursingFaqs.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))};
 return <NursingLayout title="Perguntas frequentes" path="/faq" description="Tire dúvidas sobre avaliação de feridas, frequência das visitas, materiais, orçamento e atendimento em São Paulo, ABC e Grande São Paulo." intro="As respostas que você precisa, sem complicar."><Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet><section className="care-section"><div className="container-editorial grid lg:grid-cols-12 gap-8 lg:gap-16"><aside className="lg:col-span-4"><NursingHeading eyebrow="PODE PERGUNTAR" title="Vamos deixar tudo claro." /><p className="text-sm text-muted-foreground mb-6">Se a sua dúvida não estiver aqui, estamos a uma conversa de distância.</p><Link to="/contato" className="care-story-link">FALE COM A AEGIS CARE</Link></aside><div className="lg:col-span-8"><NursingFaq /></div></div></section><NursingClosing /></NursingLayout>;
}
