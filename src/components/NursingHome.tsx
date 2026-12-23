import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, HeartHandshake } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { NursingQuote, NursingHeading, NursingFounder, NursingClosing, NursingFaq, NursingCareExplorer, NursingJourney } from "@/components/NursingShared";
import { nursingMedia } from "@/data/nursingMedia";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function NursingHome() {
 return <>
  <section id="inicio" className="renew-hero relative isolate">
   <div className="container-editorial renew-hero-grid">
    <div className="renew-hero-copy">
     <p className="eyebrow renew-arrival">ENFERMAGEM E CURATIVOS EM CASA</p>
     <h1 className="renew-arrival">Você não precisa<br className="hidden lg:block" /> cuidar dessa ferida<br className="hidden lg:block" /> <em>sozinho.</em></h1>
     <p className="renew-hero-description renew-arrival">A preocupação com a ferida não precisa tomar conta da sua casa. Um enfermeiro vai até você, avalia, realiza o curativo e orienta os próximos cuidados.</p>
     <div className="renew-arrival"><NursingQuote /><Link to="/diferenciais#cuidados" className="renew-secondary-link">Conheça nossos cuidados <ArrowUpRight className="size-4" /></Link></div>
     <div className="renew-hero-location renew-arrival"><MapPin className="size-4 shrink-0" /><span>São Paulo capital, ABC e Grande São Paulo</span></div>
    </div>
    <div className="renew-hero-visual">
     <picture><source type="image/webp" srcSet={`${nursingMedia.careMobile} 640w, ${nursingMedia.care} 1152w`} sizes="(min-width: 1024px) 46vw, (min-width: 768px) 48vw, 90vw" /><img src={nursingMedia.care} alt="Imagem ilustrativa de um enfermeiro realizando curativo na perna de uma pessoa idosa em casa" width={1152} height={1440} {...{ fetchpriority: "high" }} decoding="async" /></picture>
     <div className="renew-photo-caption"><HeartHandshake strokeWidth={1.3} className="size-7 shrink-0" /><span>Tratar a ferida.<br /><strong>Acolher quem sente.</strong></span></div>
     <span className="renew-photo-note">Fotografia ilustrativa</span>
    </div>
   </div>
  </section>
  <div className="renew-promise-strip"><div className="container-editorial"><span>Avaliação individual</span><span>Curativos por enfermeiro</span><span>Orientação para a família</span></div></div>
  <ScrollReveal>
   <section id="servicos" className="care-section renew-services scroll-mt-28"><div className="container-editorial"><div className="renew-section-top"><NursingHeading eyebrow="O QUE VOCÊ PRECISA HOJE?" title="Não é só trocar um curativo. É saber como cuidar." /><p>Da primeira avaliação ao acompanhamento. Explore o cuidado que faz sentido para você.</p></div><NursingCareExplorer compact /><Link to="/diferenciais#cuidados" className="care-story-link mt-7">VER TODOS OS CUIDADOS<ArrowUpRight className="size-4" /></Link></div></section>
   <NursingJourney />
   <NursingFounder />
   <TestimonialsSection nursing />
   <section className="care-section bg-care-surface"><div className="container-editorial grid lg:grid-cols-12 gap-8 lg:gap-16"><div className="lg:col-span-4"><NursingHeading eyebrow="SEM DÚVIDAS NO CAMINHO" title="Antes de abrir a porta, vamos conversar." /><Link to="/faq" className="care-story-link">TODAS AS PERGUNTAS<ArrowUpRight className="size-4" /></Link></div><div className="lg:col-span-8"><NursingFaq limit={3} /></div></div></section>
   <NursingClosing />
  </ScrollReveal>
 </>;
}
