import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NursingHome from "@/components/NursingHome";

export default function Index() {
 const { hash } = useLocation();
 useEffect(() => {
  if (!hash) return;
  const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  return () => cancelAnimationFrame(frame);
 }, [hash]);
 return <div className="nursing-home"><Helmet><link rel="canonical" href="https://www.aegiscare.com.br/" /></Helmet><Header /><main><NursingHome /></main><Footer /></div>;
}
