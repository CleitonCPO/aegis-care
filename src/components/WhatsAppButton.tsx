import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppMark from "@/components/WhatsAppMark";
import { nursingQuoteUrl } from "@/data/nursing";
import { Link } from "react-router-dom";
export default function WhatsAppButton() {
 const [open,setOpen] = useState(false);
 return <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end gap-3">{open && <section aria-label="Contato pelo WhatsApp" className="w-[300px] max-w-[calc(100vw-32px)] border border-border rounded-md bg-card shadow-elevated overflow-hidden"><div className="bg-emerald text-emerald-foreground p-4 flex justify-between items-center gap-3"><div><p className="font-semibold text-sm">Cleiton Oliveira</p><p className="text-xs">Enfermagem · Aegis Care</p></div><Button variant="ghost" size="icon" aria-label="Fechar contato" className="text-emerald-foreground hover:bg-emerald-foreground/10 hover:text-emerald-foreground" onClick={()=>setOpen(false)}><X /></Button></div><div className="p-5"><p className="text-sm leading-relaxed mb-5">Olá! Sou Cleiton, enfermeiro da Aegis Care. Precisa de orientação sobre uma ferida ou um curativo? Vamos conversar.</p><Button asChild variant="whatsapp" className="w-full tracking-normal"><a href={nursingQuoteUrl} target="_blank" rel="noopener noreferrer"><WhatsAppMark />ABRIR WHATSAPP</a></Button><Link to="/contato" onClick={()=>setOpen(false)} className="block text-center text-sm text-emerald underline mt-4">Preencher formulário de contato</Link></div></section>}<Button variant="whatsapp" size="icon" aria-label={open?"Fechar contato pelo WhatsApp":"Fale conosco pelo WhatsApp"} aria-expanded={open} onClick={()=>setOpen(!open)} className="rounded-full h-14 w-14 shadow-elevated">{open?<X className="!size-6" />:<WhatsAppMark className="!size-7" />}</Button></div>;
}
