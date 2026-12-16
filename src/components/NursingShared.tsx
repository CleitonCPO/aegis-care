import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppMark from "@/components/WhatsAppMark";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { founderCredentials, nursingFaqs, nursingQuoteUrl, serviceRegions } from "@/data/nursing";
import founder from "@/assets/cleiton-oliveira-consultorio-optimized.webp";
import founderMobile from "@/assets/cleiton-oliveira-consultorio-mobile.webp";

export const siteOrigin = "https://www.aegiscare.com.br";

export function NursingQuote({ label = "SOLICITAR ORÇAMENTO", service, className = "" }: { label?: string; service?: string; className?: string }) {
  const href = service ? `https://wa.me/5511920067183?text=${encodeURIComponent(`Olá, Aegis Care! Gostaria de um orçamento para ${service}, no local onde o paciente está.`)}` : nursingQuoteUrl;
  return <Button asChild variant="whatsapp" size="lg" className={`min-h-12 h-auto py-4 whitespace-normal text-xs tracking-normal ${className}`}><a href={href} target="_blank" rel="noopener noreferrer"><WhatsAppMark className="size-5 shrink-0" />{label}</a></Button>;
}

export function NursingHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="mb-8 max-w-3xl"><span className="eyebrow text-emerald mb-3">{eyebrow}</span><h2 className="text-3xl md:text-4xl leading-tight">{title}</h2>{children && <p className="mt-4 text-muted-foreground">{children}</p>}</div>;
}

export function NursingLayout({ title, description, path, children, intro }: { title: string; description: string; path: string; children: ReactNode; intro?: string }) {
  return <div className="nursing-site min-h-screen"><Helmet><title>{title} | Aegis Care</title><meta name="description" content={description} /><link rel="canonical" href={`${siteOrigin}${path}`} /><meta property="og:title" content={`${title} | Aegis Care`} /><meta property="og:description" content={description} /><meta property="og:url" content={`${siteOrigin}${path}`} /></Helmet><Header /><main id="conteudo">{intro && <section className="pt-36 pb-12 md:pt-40 md:pb-16 bg-care-surface border-b border-border"><div className="container-editorial"><Link to="/" className="text-sm text-emerald">Início</Link><span className="text-muted-foreground text-sm"> / {title}</span><h1 className="text-4xl md:text-5xl mt-6 mb-5 max-w-4xl">{title}</h1><p className="max-w-2xl text-lg text-muted-foreground">{intro}</p></div></section>}<ScrollReveal>{children}</ScrollReveal></main><Footer /></div>;
}

export function NursingFaq({ limit }: { limit?: number }) {
  return <Accordion type="single" collapsible>{nursingFaqs.slice(0, limit).map((faq, i) => <AccordionItem key={faq.question} value={`faq-${i}`}><AccordionTrigger className="text-left text-base md:text-lg py-5">{faq.question}</AccordionTrigger><AccordionContent className="text-base leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion>;
}

export function NursingFounder({ detailed = false }: { detailed?: boolean }) {
  return <section id="fundador" className="py-14 md:py-20 bg-care-surface scroll-mt-28"><div className="container-editorial grid md:grid-cols-12 gap-8 md:gap-14 items-center"><picture className="md:col-span-5"><source type="image/webp" srcSet={`${founderMobile} 768w, ${founder} 1086w`} sizes="(min-width: 768px) 38vw, 90vw" /><img src={founder} alt="Cleiton Oliveira, enfermeiro fundador da Aegis Care" width={480} height={600} loading="lazy" className="w-full aspect-[4/5] max-h-[520px] object-cover object-top rounded-sm" /></picture><div className="md:col-span-7"><NursingHeading eyebrow="Quem conduz o cuidado" title="Cleiton Oliveira" /><ul className="space-y-2 text-emerald font-medium mb-6">{founderCredentials.map(c => <li key={c}>{c}</li>)}</ul><p className="text-muted-foreground prose-justified">Enfermeiro e fundador da Aegis Care, Cleiton une conhecimento técnico à escuta de quem precisa de cuidado. Seu compromisso é tratar a ferida sem perder de vista a pessoa, sua história e sua família.</p>{detailed && <p className="mt-5 text-muted-foreground prose-justified">Sua trajetória inclui atuação na linha de frente da pandemia e experiência na assistência domiciliar. A Aegis nasceu dessa vivência: estar presente, orientar com clareza e cuidar com respeito à autonomia de cada pessoa.</p>}<div className="mt-7">{detailed ? <NursingQuote /> : <Button asChild variant="outline" className="tracking-normal"><Link to="/quem-somos">CONHEÇA NOSSA HISTÓRIA<ArrowUpRight /></Link></Button>}</div></div></div></section>;
}

export function NursingClosing() {
  return <section className="py-14 md:py-16 bg-petroleum text-petroleum-foreground"><div className="container-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-7"><div className="max-w-2xl"><div className="flex items-center gap-2 text-care-accent text-sm mb-4"><MapPin className="size-4 shrink-0" />{serviceRegions.join(" · ")}</div><h2 className="text-3xl md:text-4xl text-petroleum-foreground mb-4">O próximo passo pode começar com uma conversa.</h2><p>Conte o que você precisa. Vamos orientar o atendimento no conforto da sua casa.</p></div><div className="shrink-0"><NursingQuote /><Link to="/contato" className="block mt-4 text-sm underline underline-offset-4">Prefere preencher o formulário?</Link></div></div></section>;
}