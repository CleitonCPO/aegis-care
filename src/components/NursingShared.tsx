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

export function NursingPhoto({ src, mobile, alt, className = "" }: { src: string; mobile?: string; alt: string; className?: string }) {
 return <picture className={`care-image-frame ${className}`}>{mobile && <source type="image/webp" srcSet={`${mobile} 540w, ${src} 960w`} sizes="(min-width: 768px) 45vw, 90vw" />}<img src={src} alt={alt} width={960} height={720} loading="lazy" decoding="async" /></picture>;
}

export function NursingQuote({ label = "SOLICITAR ORÇAMENTO", service, className = "" }: { label?: string; service?: string; className?: string }) {
 const href = service ? `https://wa.me/5511920067183?text=${encodeURIComponent(`Olá, Aegis Care! Gostaria de um orçamento para ${service}, no local onde o paciente está.`)}` : nursingQuoteUrl;
 return <Button asChild variant="whatsapp" size="lg" className={`min-h-12 h-auto py-4 whitespace-normal text-[11px] tracking-normal shadow-none hover:shadow-quiet ${className}`}><a href={href} target="_blank" rel="noopener noreferrer"><WhatsAppMark className="size-4 shrink-0" />{label}<ArrowUpRight className="size-4 shrink-0" /></a></Button>;
}
export function NursingHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
 return <div className="mb-6 max-w-2xl"><span className="eyebrow mb-4">{eyebrow}</span><h2 className="text-3xl md:text-4xl leading-tight">{title}</h2>{children && <p className="mt-4 text-sm text-muted-foreground">{children}</p>}</div>;
}
export function NursingLayout({ title, description, path, children, intro, className = "" }: { title: string; description: string; path: string; children: ReactNode; intro?: string; className?: string }) {
 return <div className={`nursing-site min-h-screen ${className}`}><Helmet><title>{title} | Aegis Care</title><meta name="description" content={description} /><link rel="canonical" href={`${siteOrigin}${path}`} /><meta property="og:title" content={`${title} | Aegis Care`} /><meta property="og:description" content={description} /><meta property="og:url" content={`${siteOrigin}${path}`} /></Helmet><Header /><main id="conteudo">{intro && <section className="care-page-intro"><div className="container-editorial"><nav aria-label="Navegação estrutural" className="flex items-center gap-3 text-xs mb-6"><Link to="/" className="text-emerald">Início</Link><span className="text-muted-foreground">/</span><span aria-current="page" className="text-muted-foreground">{title}</span></nav><h1 className="mb-5 max-w-4xl">{title}</h1><p className="text-muted-foreground">{intro}</p></div></section>}<ScrollReveal>{children}</ScrollReveal></main><Footer /></div>;
}
export function NursingFaq({ limit }: { limit?: number }) {
 return <Accordion type="single" collapsible>{nursingFaqs.slice(0, limit).map((faq,i)=><AccordionItem key={faq.question} value={`faq-${i}`}><AccordionTrigger className="text-left text-sm md:text-base font-normal py-5">{faq.question}</AccordionTrigger><AccordionContent className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion>;
}
export function NursingFounder({ detailed = false }: { detailed?: boolean }) {
 return <section id="fundador" className="care-section bg-care-surface scroll-mt-28"><div className="container-editorial grid md:grid-cols-12 gap-8 md:gap-16 items-center"><picture className="md:col-span-4"><source type="image/webp" srcSet={`${founderMobile} 768w, ${founder} 1086w`} sizes="(min-width: 768px) 30vw, 90vw" /><img src={founder} alt="Cleiton Oliveira, enfermeiro fundador da Aegis Care" width={480} height={600} loading="lazy" className="care-founder-photo" /></picture><div className="md:col-span-8"><NursingHeading eyebrow="CONHECIMENTO E PRESENÇA" title="Cleiton Oliveira" /><span className="block text-xs text-emerald mb-5">ENFERMEIRO · FUNDADOR DA AEGIS CARE</span><p className="text-muted-foreground text-sm max-w-xl mb-5">Um olhar técnico, uma escuta humana. À frente da Aegis Care, Cleiton conduz o cuidado respeitando a história de cada pessoa.</p><ul className="flex flex-col gap-2 text-xs text-emerald mb-6">{founderCredentials.slice(1).map(c=><li key={c}>{c}</li>)}</ul>{detailed && <p className="text-muted-foreground text-sm max-w-xl mb-6">A experiência na assistência domiciliar e na linha de frente da pandemia deu forma a um propósito: estar presente, orientar com clareza e respeitar a autonomia de quem recebe o cuidado.</p>}{detailed ? <NursingQuote /> : <Link to="/quem-somos#fundador" className="care-story-link">CONHEÇA NOSSA HISTÓRIA<ArrowUpRight className="size-4" /></Link>}</div></div></section>;
}
export function NursingClosing() {
 return <section className="care-section bg-petroleum text-petroleum-foreground"><div className="container-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-8"><div className="max-w-xl"><span className="text-care-accent text-xs block mb-5">VAMOS CONVERSAR?</span><h2 className="text-3xl md:text-4xl mb-5">O cuidado começa<br /><em>quando você é ouvido.</em></h2><p className="text-sm mb-5">Conte o que precisa. Vamos combinar o próximo passo.</p><div className="flex items-center gap-2 text-care-accent text-xs"><MapPin className="size-4 shrink-0" />{serviceRegions.join(" · ")}</div></div><div className="shrink-0"><NursingQuote className="border border-care-accent/40" /><Link to="/contato" className="block mt-4 text-xs underline underline-offset-4">Ou envie sua solicitação pelo formulário<ArrowUpRight className="inline size-3 ml-2" /></Link></div></div></section>;
}
