import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, MoveUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import { NursingQuote, NursingHeading, NursingFounder, NursingClosing, NursingFaq } from "@/components/NursingShared";
import { careSteps, nursingServices } from "@/data/nursing";
import carePhoto from "@/assets/cuidado-aegis-premium.jpg";
import careWebp from "@/assets/cuidado-acolhedor.webp";
import careMobile from "@/assets/cuidado-acolhedor-mobile.webp";

export default function NursingHome() {
 const featured = nursingServices.filter((_, i) => [1, 2, 3, 4, 5, 6].includes(i));
 return <>
  <section id="inicio" className="care-editorial-hero relative isolate overflow-hidden bg-background">
   <picture className="care-editorial-photo"><source type="image/webp" srcSet={`${careMobile} 640w, ${careWebp} 1080w`} sizes="(min-width: 768px) 64vw, 100vw" /><img src={carePhoto} alt="Mãos envolvendo uma xícara em um momento de acolhimento em casa" width={1080} height={1920} fetchPriority="high" /></picture>
   <div className="care-editorial-veil" />
   <div className="container-editorial"><div className="max-w-xl">
    <p className="eyebrow mb-5">AEGIS CARE · ENFERMAGEM DOMICILIAR</p>
    <h1 className="mb-6">Tratamento de feridas.<br /><em>No conforto<br className="hidden md:block" /> da sua casa.</em></h1>
    <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-sm mb-7">Não é preciso sair de casa para receber cuidado. Levamos avaliação, curativos e orientação até você.</p>
    <div className="flex flex-wrap gap-4 items-center"><NursingQuote className="px-5" /><Button asChild variant="link" className="px-0 text-xs text-petroleum"><Link to="/diferenciais">NOSSA FORMA DE CUIDAR<ArrowUpRight /></Link></Button></div>
   </div></div>
  </section>
  <div className="border-y border-border bg-care-surface"><div className="container-editorial flex flex-col md:flex-row items-start md:items-center justify-between gap-3 py-5 text-xs"><span className="flex items-center gap-2 text-emerald"><MapPin className="size-4" />São Paulo capital · ABC · Grande São Paulo</span><span className="text-muted-foreground">Para adultos e pessoas idosas. Perto de quem importa.</span></div></div>
  <ScrollReveal>
   <section id="servicos" className="care-section scroll-mt-28"><div className="container-editorial"><div className="grid lg:grid-cols-12 gap-8 lg:gap-16"><div className="lg:col-span-4"><NursingHeading eyebrow="O QUE FAZEMOS" title="Cada ferida precisa de um olhar. Cada pessoa, também." /><p className="text-muted-foreground text-sm mb-6">Avaliação individual e curativos de enfermagem, com um plano para a sua necessidade.</p><NursingQuote className="px-4" /></div><div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8">{featured.map((service,i)=><article className="care-service-item" key={service.title}><span className="service-number">0{i+1}</span><div className="flex-1 min-w-0"><h3 className="mb-3">{service.title}</h3><p className="text-muted-foreground">{["Coberturas e cuidados definidos após a avaliação.","Cuidado com a lesão e orientação para a pele.","Atenção às feridas relacionadas à circulação.","Cuidados locais e atenção aos sinais de alerta.","Curativos após a cirurgia, conforme orientação da equipe.","Cuidado com a estomia e com a pele ao redor."][i]}</p><Button asChild variant="link" className="text-emerald px-0 mt-3 text-[11px]"><a href={`https://wa.me/5511920067183?text=${encodeURIComponent(`Olá, Aegis Care! Gostaria de solicitar orçamento para ${service.title}.`)}`} target="_blank" rel="noopener noreferrer">SOLICITAR ORÇAMENTO<MoveUpRight className="size-3" /></a></Button></div></article>)}</div></div></div></section>
   <section className="care-section bg-care-surface"><div className="container-editorial"><div className="grid md:grid-cols-2 gap-8 items-start mb-9"><NursingHeading eyebrow="DO PRIMEIRO CONTATO AO CUIDADO" title="Um passo de cada vez. Com você." /><div className="text-sm text-muted-foreground"><p className="mb-5">Na primeira avaliação, combinamos as visitas, os curativos e as orientações. A frequência acompanha a sua necessidade.</p><Link to="/faq" className="care-story-link">TIRE SUAS DÚVIDAS<ArrowUpRight className="size-4" /></Link></div></div><ol className="grid md:grid-cols-3 gap-7">{careSteps.map((step,i)=><li key={step.title} className="border-t border-border pt-5"><span className="text-xs text-emerald">0{i+1}</span><h3 className="text-2xl my-3">{step.title}</h3><p className="text-muted-foreground text-sm">{["Vamos até você e avaliamos a ferida.","Definimos visitas, curativos e orientações.","Cuidamos e reavaliamos conforme a evolução."][i]}</p></li>)}</ol></div></section>
   <section className="care-section"><div className="container-editorial grid md:grid-cols-2 gap-8 lg:gap-16"><NursingHeading eyebrow="A NOSSA ESSÊNCIA" title="A sua vida continua. O cuidado chega até ela." /><div><p className="text-muted-foreground text-sm mb-6">A Aegis Care nasceu para cuidar de pessoas onde elas se sentem bem. Com escuta, presença e respeito à rotina de cada casa.</p><ul className="space-y-3 mb-7 text-sm">{["No seu lar, perto de quem você ama","Orientação clara para você e sua família","Plano individual, sem rotina imposta"].map(item=><li key={item} className="flex gap-3 items-center"><Check className="size-4 text-emerald shrink-0" />{item}</li>)}</ul><Link to="/quem-somos" className="care-story-link">CONHEÇA A AEGIS CARE<ArrowUpRight className="size-4" /></Link></div></div></section>
   <NursingFounder />
   <section className="care-section"><div className="container-editorial grid lg:grid-cols-12 gap-8 lg:gap-16"><div className="lg:col-span-4"><NursingHeading eyebrow="ANTES DE COMEÇAR" title="Mais clareza. Menos insegurança." /><Link to="/faq" className="care-story-link">TODAS AS PERGUNTAS<ArrowUpRight className="size-4" /></Link></div><div className="lg:col-span-8"><NursingFaq limit={3} /></div></div></section>
   <NursingClosing />
  </ScrollReveal>
 </>;
}
