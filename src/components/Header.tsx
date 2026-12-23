import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-aegis-care-optimized.webp";
import { nursingQuoteUrl } from "@/data/nursing";
import { siteLinks } from "@/data/siteNavigation";
export default function Header() {
 const [open,setOpen] = useState(false);
 const { pathname } = useLocation();
 useEffect(()=>setOpen(false),[pathname]);
 return <header className="renew-header fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"><a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:bg-background focus:p-3">Ir para o conteúdo</a><div className="container-editorial flex items-center justify-between gap-4 py-4"><Link to="/" aria-label="Aegis Care, início"><img src={logo} alt="Aegis Care" width={120} height={56} className="h-14 w-auto" /></Link><nav aria-label="Menu principal" className="hidden lg:flex gap-5 renew-main-nav">{siteLinks.map(([path,label])=><NavLink key={path} to={path} end={path==="/"} className={({isActive})=>`text-sm font-medium hover:text-emerald ${isActive?"text-emerald border-b border-gold":"text-foreground"}`}>{label}</NavLink>)}</nav><div className="flex items-center gap-2"><Button asChild variant="whatsapp" size="sm" className="hidden sm:inline-flex text-xs tracking-normal"><a href={nursingQuoteUrl} target="_blank" rel="noopener noreferrer">SOLICITAR ORÇAMENTO</a></Button><Button variant="ghost" size="icon" className="lg:hidden text-foreground" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div></div>{open && <nav id="mobile-menu" aria-label="Menu móvel" className="lg:hidden bg-background border-t border-border px-6 py-4 max-h-[80svh] overflow-auto">{siteLinks.map(([path,label])=><NavLink key={path} to={path} end={path==="/"} onClick={()=>setOpen(false)} className={({isActive})=>`block py-4 ${isActive?"text-emerald font-semibold":"text-foreground"}`}>{label}</NavLink>)}<Button asChild variant="whatsapp" className="mt-3 tracking-normal"><a href={nursingQuoteUrl} target="_blank" rel="noopener noreferrer">SOLICITAR ORÇAMENTO</a></Button></nav>}</header>;
}
