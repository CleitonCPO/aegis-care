import { Link } from "react-router-dom";
import { HeartHandshake, Home, ClipboardCheck, MessageCircle, ShieldCheck, CalendarCheck } from "lucide-react";
import { NursingLayout, NursingHeading, NursingFounder, NursingClosing, NursingFaq, NursingQuote, NursingPhoto } from "@/components/NursingShared";
import { Helmet } from "react-helmet-async";
import { nursingFaqs } from "@/data/nursing";
import nursingPhoto from "@/assets/enfermagem-acolhedora.webp";
import nursingMobile from "@/assets/enfermagem-acolhedora-mobile.webp";
import carePhoto from "@/assets/cuidado-acolhedor.webp";
import careMobile from "@/assets/cuidado-acolhedor-mobile.webp";
import founderPhoto from "@/assets/cleiton-oliveira-consultorio-optimized.webp";
import TestimonialsSection from "@/components/TestimonialsSection";

export function NursingAbout() {
 const values = [
  { icon: HeartHandshake, title: "Acolher", text: "Respeito à sua história, à sua casa e às suas escolhas.", photo: carePhoto, mobile: careMobile, alt: "Um momento de carinho e companhia dentro de casa" },
  { icon: ClipboardCheck, title: "Cuidar com critério", text: "Avaliação individual e um plano de cuidado para a sua necessidade.", photo: nursingPhoto, mobile: nursingMobile, alt: "Profissional de enfermagem acolhendo uma pessoa em casa" },
  { icon: MessageCircle, title: "Orientar com clareza", text: "Escuta e orientação para que você e sua família participem do cuidado.", photo: founderPhoto, alt: "Cleiton Oliveira, enfermeiro e fundador da Aegis Care" },
 ];
 return <NursingLayout title="Quem Somos" path="/quem-somos" className="care-about" description="Conheça a Aegis Care e Cleiton Oliveira. Cuidado de feridas em casa com escuta, técnica e acolhimento." intro="Uma empresa de humanos, para humanos.">
  <section className="care-section"><div className="container-editorial grid md:grid-cols-2 gap-8 lg:gap-16 items-center"><NursingPhoto src={nursingPhoto} mobile={nursingMobile} alt="Profissional de enfermagem conversando com um paciente no conforto de casa" className="care-about-main-photo" /><div><NursingHeading eyebrow="NOSSA ESSÊNCIA" title="A técnica cuida da ferida. A presença cuida de você." /><div className="space-y-5 text-base md:text-lg text-muted-foreground"><p>A Aegis Care nasceu para levar enfermagem e cuidado de feridas ao lugar onde a vida acontece: a sua casa. Perto de quem você ama, com respeito à sua rotina.</p><p>Avaliamos, planejamos e cuidamos. Também escutamos, explicamos e acolhemos. Porque cada pessoa precisa de um olhar só seu.</p></div><Link to="/contato" className="care-story-link mt-6">CONVERSE COM A NOSSA EQUIPE</Link></div></div></section>
  <section className="care-section bg-care-surface"><div className="container-editorial"><NursingHeading eyebrow="O QUE NOS MOVE" title="Um cuidado feito de encontros." /><div className="grid md:grid-cols-3 gap-8">{values.map(value=><article key={value.title} className="care-value-item"><NursingPhoto src={value.photo} mobile={value.mobile} alt={value.alt} /><div className="flex items-center gap-3 mt-6 mb-4"><value.icon className="text-emerald size-6 shrink-0" strokeWidth={1.25} /><h2 className="text-3xl">{value.title}</h2></div><p className="text-base text-muted-foreground">{value.text}</p></article>)}</div></div></section>
  <NursingFounder detailed /><TestimonialsSection nursing /><NursingClosing />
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
 return <NursingLayout title="Nossa forma de cuidar" path="/diferenciais" description="Avaliação individual, conforto em casa e orientação para a família. Conheça a forma de cuidar da Aegis Care." intro="Conhecimento para tratar. Sensibilidade para estar presente."><section className="care-section"><div className="container-editorial grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">{differences.map((d,i)=><article key={d.title} className="border-t border-border pt-6">{i < 3 && <NursingPhoto src={i === 1 ? carePhoto : nursingPhoto} mobile={i === 1 ? careMobile : nursingMobile} alt={i === 1 ? "Carinho e companhia no ambiente de casa" : "Acolhimento de enfermagem no domicílio"} className="mb-6" />}<div className="flex items-center justify-between mb-5"><d.icon className="size-6 text-emerald" strokeWidth={1.25} /><span className="text-xs text-muted-foreground">0{i+1}</span></div><h2 className="text-3xl mb-4">{d.title}</h2><p className="text-muted-foreground text-base">{d.text}</p></article>)}</div></section><section className="care-section bg-care-surface"><div className="container-editorial grid md:grid-cols-2 gap-8 items-center"><NursingHeading eyebrow="ONDE ESTAMOS" title="O foco é a sua casa. O cuidado pode ir além." /><div><p className="text-sm text-muted-foreground mb-6">São Paulo capital, ABC e Grande São Paulo. Também podemos atender no hospital ou residencial, mediante autorização da instituição.</p><NursingQuote /></div></div></section><NursingClosing /></NursingLayout>;
}
export function NursingFaqPage() {
 const schema = {"@context":"https://schema.org","@type":"FAQPage","@id":"https://www.aegiscare.com.br/faq#faq",mainEntity:nursingFaqs.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))};
 return <NursingLayout title="Perguntas frequentes" path="/faq" description="Tire dúvidas sobre avaliação de feridas, frequência das visitas, materiais, orçamento e atendimento em São Paulo, ABC e Grande São Paulo." intro="As respostas que você precisa, sem complicar."><Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet><section className="care-section"><div className="container-editorial grid lg:grid-cols-12 gap-8 lg:gap-16"><aside className="lg:col-span-4"><NursingHeading eyebrow="PODE PERGUNTAR" title="Vamos deixar tudo claro." /><p className="text-sm text-muted-foreground mb-6">Se a sua dúvida não estiver aqui, estamos a uma conversa de distância.</p><Link to="/contato" className="care-story-link">FALE COM A AEGIS CARE</Link></aside><div className="lg:col-span-8"><NursingFaq /></div></div></section><NursingClosing /></NursingLayout>;
}
