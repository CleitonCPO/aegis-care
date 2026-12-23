import type { ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, MapPin, ClipboardCheck, Bandage, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppMark from "@/components/WhatsAppMark";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { nursingFaqs, nursingQuoteUrl, serviceRegions, nursingServices, careSteps, laserTherapy } from "@/data/nursing";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import founder from "@/assets/cleiton-oliveira-consultorio-optimized.webp";
import founderMobile from "@/assets/cleiton-oliveira-consultorio-mobile.webp";
export const siteOrigin = "https://www.aegiscare.com.br";

export function NursingPhoto({ src, mobile, alt, className = "" }: { src: string; mobile?: string; alt: string; className?: string }) {
 return <picture className={`care-image-frame ${className}`}>{mobile && <source type="image/webp" srcSet={`${mobile} 540w, ${src} 960w`} sizes="(min-width: 768px) 45vw, 90vw" />}<img src={src} alt={alt} width={960} height={720} loading="lazy" decoding="async" /></picture>;
}

export function NursingQuote({ label = "SOLICITAR ORÇAMENTO", service, className = "" }: { label?: string; service?: string; className?: string }) {
 const href = service ? `https://wa.me/5511920067183?text=${encodeURIComponent(`Olá, Aegis Care! Gostaria de um orçamento para ${service}, no local onde o paciente está.`)}` : nursingQuoteUrl;
 return <Button asChild variant="whatsapp" size="lg" className={`renew-quote min-h-12 h-auto py-4 whitespace-normal text-[11px] tracking-normal shadow-none hover:shadow-quiet ${className}`}><a href={href} target="_blank" rel="noopener noreferrer"><WhatsAppMark className="size-4 shrink-0" />{label}<ArrowUpRight className="size-4 shrink-0" /></a></Button>;
}
export function NursingHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
 return <div className="mb-6 max-w-2xl"><span className="eyebrow mb-4">{eyebrow}</span><h2 className="text-3xl md:text-4xl leading-tight">{title}</h2>{children && <p className="mt-4 text-sm text-muted-foreground">{children}</p>}</div>;
}
export function NursingLayout({ title, description, path, children, intro, className = "" }: { title: string; description: string; path: string; children: ReactNode; intro?: string; className?: string }) {
 return <div className={`nursing-site nursing-renew min-h-screen ${className}`}><Helmet><title>{title} | Aegis Care</title><meta name="description" content={description} /><link rel="canonical" href={`${siteOrigin}${path}`} /><meta property="og:title" content={`${title} | Aegis Care`} /><meta property="og:description" content={description} /><meta property="og:url" content={`${siteOrigin}${path}`} /></Helmet><Header /><main id="conteudo" className="renew-page-enter">{intro && <section className="care-page-intro renew-page-intro"><div className="container-editorial"><nav aria-label="Navegação estrutural" className="flex items-center gap-3 text-xs mb-6"><Link to="/" className="text-emerald">Início</Link><span className="text-muted-foreground">/</span><span aria-current="page" className="text-muted-foreground">{title}</span></nav><span className="renew-intro-line" aria-hidden="true" /><h1 className="mb-5 max-w-4xl">{title}</h1><p className="text-muted-foreground">{intro}</p></div></section>}<ScrollReveal>{children}</ScrollReveal></main><Footer /></div>;
}
export function NursingFaq({ limit }: { limit?: number }) {
 return <Accordion type="single" collapsible>{nursingFaqs.slice(0, limit).map((faq,i)=><AccordionItem key={faq.question} value={`faq-${i}`}><AccordionTrigger className="text-left text-sm md:text-base font-normal py-5">{faq.question}</AccordionTrigger><AccordionContent className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion>;
}
export function NursingFounder({ detailed = false }: { detailed?: boolean }) {
 return <section id="fundador" className="care-section renew-founder scroll-mt-28"><div className="container-editorial grid md:grid-cols-12 gap-8 md:gap-16 items-center"><div className="md:col-span-5 renew-founder-portrait"><NursingPhoto src={founder} mobile={founderMobile} alt="Cleiton Oliveira, enfermeiro fundador da Aegis Care" className="renew-founder-frame" /><span className="renew-founder-signature">Cleiton Oliveira</span></div><div className="md:col-span-7"><NursingHeading eyebrow="QUEM ESTÁ POR TRÁS DO CUIDADO" title="Conhecimento para tratar. Presença para acolher." /><p className="text-muted-foreground mb-5">Quando alguém da família precisa de cuidado, cada dúvida pesa. A Aegis Care é conduzida por Cleiton Oliveira, enfermeiro, especialista em Gerontologia e pós-graduado em Feridas e Curativos.</p><blockquote className="renew-founder-quote">“Se você está aqui, é porque ama alguém e quer o melhor para essa pessoa. Eu entendo. É exatamente por isso que a Aegis existe.”</blockquote><p className="text-emerald mt-5 mb-6">Cleiton Oliveira · Fundador da Aegis Care</p>{detailed && <p className="text-muted-foreground mb-6">A experiência na assistência domiciliar e na linha de frente da pandemia deu forma a um propósito: estar presente, orientar com clareza e respeitar a autonomia de quem recebe o cuidado.</p>}{detailed ? <NursingQuote /> : <Link to="/quem-somos#fundador" className="care-story-link">CONHEÇA NOSSA HISTÓRIA<ArrowUpRight className="size-4" /></Link>}</div></div></section>;
}
export function NursingClosing() {
 return <section className="care-section bg-petroleum text-petroleum-foreground renew-closing"><div className="container-editorial grid lg:grid-cols-12 items-center gap-8"><div className="lg:col-span-8"><span className="text-care-accent block mb-5">UM PRIMEIRO PASSO. MENOS INCERTEZA.</span><h2 className="mb-5">Vamos cuidar<br /><em>do que preocupa você.</em></h2><p className="max-w-xl mb-5">Conte o que está acontecendo e onde será o atendimento. Vamos conversar sobre a avaliação e combinar o próximo passo, sem compromisso de contratar.</p><div className="flex items-center gap-2 text-care-accent"><MapPin className="size-4 shrink-0" />{serviceRegions.join(" · ")}</div></div><div className="lg:col-span-4"><NursingQuote className="border border-care-accent/40" /><Link to="/contato" className="block mt-5 underline underline-offset-4">Prefere escrever? Abra o formulário<ArrowUpRight className="inline size-4 ml-2" /></Link></div></div></section>;
}

export function NursingCareExplorer({ compact = false }: { compact?: boolean }) {
 const [params, setParams] = useSearchParams();
 const options = [
  { id: "avaliacao", label: "Avaliação", icon: ClipboardCheck, title: "Primeiro, entender a ferida. E você.", text: "Não sabe qual cobertura usar ou por onde começar? Avaliamos a ferida, as condições de saúde e o cuidado que já existe para elaborar um plano individual.", service: nursingServices[0], detail: "Você recebe orientação sobre os cuidados, os materiais e a frequência das visitas." },
  { id: "curativos", label: "Curativos", icon: Bandage, title: "O curativo certo começa com um olhar atento.", text: "O enfermeiro realiza o curativo em casa e orienta o cuidado entre as visitas. A escolha da cobertura acompanha a avaliação, não uma solução igual para todas as feridas.", service: nursingServices[1], detail: "Acompanhamos lesões por pressão, úlceras venosas, feridas relacionadas ao diabetes e feridas cirúrgicas." },
  { id: "laserterapia", label: "Laserterapia", icon: Sparkles, title: "Um recurso complementar. Uma indicação individual.", text: laserTherapy.text, service: {title: "indicação e disponibilidade de laserterapia"}, detail: `${laserTherapy.caution} ${laserTherapy.availability}` },
 ];
 const selected = options.some(o=>o.id===params.get("cuidado")) ? params.get("cuidado")! : "avaliacao";
 return <Tabs value={selected} onValueChange={value=>setParams(previous=>{const next=new URLSearchParams(previous);next.set("cuidado",value);return next;}, {replace:true, preventScrollReset:true})} className="renew-care-explorer"><TabsList aria-label="Explore os cuidados" className="renew-care-tabs">{options.map(o=><TabsTrigger key={o.id} value={o.id} className="renew-care-tab"><o.icon className="size-5" strokeWidth={1.4} />{o.label}</TabsTrigger>)}</TabsList>{options.map((o,i)=><TabsContent key={o.id} value={o.id} className="renew-care-panel"><div className="renew-care-symbol" aria-hidden="true"><span>0{i+1}</span><o.icon strokeWidth={.8} /><span>UM PLANO PARA VOCÊ</span></div><div><span className="eyebrow">{o.label === "Laserterapia" ? "INDICAÇÃO E DISPONIBILIDADE SOB CONSULTA" : "NO CONFORTO DA SUA CASA"}</span><h3>{o.title}</h3><p>{o.text}</p><p className="renew-care-detail">{o.detail}</p><NursingQuote service={o.service.title} label={o.id === "laserterapia" ? "CONSULTAR LASERTERAPIA" : "SOLICITAR ORÇAMENTO"} />{!compact && o.id === "laserterapia" && <a className="renew-care-reference" href={laserTherapy.source} target="_blank" rel="noopener noreferrer">Referência: Resolução Cofen 787/2025</a>}</div></TabsContent>)}</Tabs>;
}

export function NursingJourney() {
 return <section className="care-section renew-journey"><div className="container-editorial grid md:grid-cols-2 gap-8 lg:gap-20"><div><NursingHeading eyebrow="COMO O CUIDADO COMEÇA" title="Você abre a porta. Nós ajudamos a encontrar o caminho." /><p className="text-muted-foreground mb-6">Não precisa ter todas as respostas para falar com a gente. Começamos entendendo a sua necessidade e combinando a avaliação.</p><Link to="/contato" className="care-story-link">CONVERSE COM A AEGIS<ArrowUpRight className="size-4" /></Link></div><Accordion type="single" defaultValue="step-0" collapsible className="renew-step-list">{careSteps.map((step,i)=><AccordionItem value={`step-${i}`} key={step.title}><AccordionTrigger className="renew-step-trigger"><span className="renew-step-number">0{i+1}</span><span>{step.title}</span></AccordionTrigger><AccordionContent className="text-muted-foreground pl-14">{step.text}</AccordionContent></AccordionItem>)}</Accordion></div></section>;
}
