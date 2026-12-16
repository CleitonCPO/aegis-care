import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { NursingLayout, NursingClosing } from "@/components/NursingShared";
import { nursingArticles } from "@/data/nursingArticles";

export default function NursingBlog() {
 return <NursingLayout title="Blog" path="/blog" description="Informações sobre curativos em casa, lesões por pressão, feridas cirúrgicas e diabetes para pacientes e famílias." intro="Um espaço para entender, aprender e cuidar."><section className="care-section"><div className="container-editorial grid md:grid-cols-2 gap-8">{nursingArticles.map(article=><article key={article.slug} className="overflow-hidden border-b border-border pb-6"><Link to={`/blog/${article.slug}`}><img src={article.image} alt={article.title} width={800} height={450} loading="lazy" className="aspect-[16/9] w-full object-cover" /></Link><div className="pt-5"><span className="text-sm text-emerald">{article.category}</span><h2 className="text-3xl mt-3 mb-4"><Link to={`/blog/${article.slug}`}>{article.title}</Link></h2><p className="text-sm text-muted-foreground mb-5">{article.summary}</p><Link to={`/blog/${article.slug}`} className="inline-flex gap-2 items-center text-sm text-emerald underline underline-offset-4">LER ARTIGO<ArrowUpRight className="size-4" /></Link></div></article>)}</div></section><NursingClosing /></NursingLayout>;
}

export function NursingArticle() {
 const { slug } = useParams();
 const article = nursingArticles.find(a=>a.slug===slug);
 if (!article) return <Navigate to="/blog" replace />;
 return <NursingLayout title={article.title} path={`/blog/${article.slug}`} description={article.summary} intro={article.summary}><article className="care-section"><div className="container-editorial max-w-4xl"><Link to="/blog" className="inline-flex gap-2 items-center text-emerald text-sm mb-8"><ArrowLeft className="size-4" />Voltar ao blog</Link><img src={article.image} alt={article.title} width={1000} height={560} className="aspect-[16/9] w-full object-cover mb-10 rounded-sm" /><div className="space-y-9 prose-justified">{article.sections.map(s=><section key={s.title}><h2 className="text-2xl mb-4">{s.title}</h2><p className="text-muted-foreground">{s.text}</p></section>)}</div><div className="mt-10 pt-6 border-t border-border text-sm text-muted-foreground"><p>Conteúdo educativo. Não substitui avaliação profissional nem define o tratamento de uma pessoa.</p><p className="mt-3">Fonte para aprofundar: <a href={article.source.url} target="_blank" rel="noopener noreferrer" className="text-emerald underline">{article.source.title}</a>.</p></div><div className="mt-10"><h2 className="text-2xl mb-5">Continue a leitura</h2><ul className="space-y-3">{nursingArticles.filter(a=>a.slug!==article.slug).slice(0,2).map(a=><li key={a.slug}><Link to={`/blog/${a.slug}`} className="text-emerald underline">{a.title}</Link></li>)}</ul></div></div></article><NursingClosing /></NursingLayout>;
}
