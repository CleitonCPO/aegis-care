import { useCallback, useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { Pause, Play } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Daniela Trivelli",
    text: "Desde o primeiro contato com a empresa até a contratação da Cuidadora não tive problemas. O enfermeiro Cleiton muito gentil e educado, selecionou uma cuidadora para a minha mãe auxiliá-la no dia do meu casamento. Que profissional maravilhosa que nos atendeu, foi carinhosa, atenciosa, educada, parecida com a família.",
  },
  {
    name: "Janete Bolgheroni",
    text: "Foi uma boa experiência, solicitei uma profissional e fui atendida prontamente. A cuidadora indicada foi ótima, educada, pontual e atenciosa.",
  },
  {
    name: "Michele Valejo",
    text: "Empresa muito atenciosa. Demonstrou atenção com o paciente e familiares e superou nossas expectativas. Recomendo os serviços.",
  },
  {
    name: "Lorena Dias",
    text: "A Aegis Care trouxe leveza e tranquilidade para nossa casa. Meu pai voltou a sorrir.",
  },
  {
    name: "Ana Paula Martins",
    text: "Contratamos a Aegis Care para acompanhar meu pai em casa e a experiência foi muito positiva. O cuidado foi bem organizado, com atenção aos detalhes e boa comunicação com a família.",
  },
  {
    name: "Mariana Costa Ferreira",
    text: "O que diferencia a Aegis Care é o lado humano. Liguei chorando no primeiro contato. A Bruna me ouviu, me acalmou e explicou como poderiam nos ajudar. Hoje meu pai tem qualidade de vida e nós, paz no coração.",
  },
  {
    name: "Sandra Regina Oliveira",
    text: "Meu sogro é bem difícil de lidar, mas a equipe da Aegis Care foi paciente desde o primeiro dia. Hoje ele até espera ansioso pelos dias de atendimento. Somos muito gratos.",
  },
  {
    name: "Eduardo Santana Lima",
    text: "Estava receoso em contratar cuidadores para minha avó, mas o acolhimento que recebemos foi surpreendente. Me senti amparado do início ao fim.",
  },
  {
    name: "Filha de paciente",
    text: "Depois do AVC do meu pai, o Cleiton esteve ao nosso lado, sempre orientando e ajudando nas decisões sobre os cuidados. Ele e a Bruna escolheram cuidadores muito bons, que sabem lidar com imprevistos, e sempre enviam alguém quando algum cuidador tem um problema. Meu pai vem tendo uma ótima recuperação: recuperou parte da mobilidade, melhorou a fala e deixou de precisar da sonda. Ele é atendido por outros profissionais e, mesmo sem gerenciá-los, o Cleiton conversa com eles para agilizar a recuperação e orientar o cuidador. Quando meu pai ficou internado, a equipe continuou acompanhando, e o Cleiton conversou bastante com o hospital, orientando as cuidadoras sobre como agir e manter todos informados. Cleiton e toda a equipe, muito obrigada. Não só eu, meu pai também agradece.",
  },
];

const TestimonialsSection = ({ nursing = false }: { nursing?: boolean }) => {
  const visibleTestimonials = nursing ? [testimonials[2], testimonials[4], { name: testimonials[8].name, text: "Depois do AVC do meu pai, o Cleiton esteve ao nosso lado, sempre orientando e ajudando nas decisões sobre os cuidados." }] : testimonials;
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const autoplay = useRef(Autoplay({ delay: 8000, playOnInit: false, stopOnInteraction: true, stopOnMouseEnter: true, stopOnFocusIn: true }));
  const resumeTimer = useRef<number>(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    if (media.addEventListener) media.addEventListener("change", syncMotion);
    else media.addListener(syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    const section = sectionRef.current;
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 }) : null;
    if (section && observer) observer.observe(section);
    else setInView(true);
    return () => {
      observer?.disconnect();
      if (media.removeEventListener) media.removeEventListener("change", syncMotion);
      else media.removeListener(syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!api) return;
    const player = autoplay.current;
    if (inView && pageVisible && !reducedMotion && !paused) player.play();
    else player.stop();
    return () => player.stop();
  }, [api, inView, pageVisible, reducedMotion, paused]);

  // Um toque pausa a leitura, mas a rolagem retoma sozinha depois de um tempo de descanso.
  const pauseForReading = useCallback(() => {
    setPaused(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 12000);
  }, []);

  useEffect(() => {
    if (!api) return;
    api.on("pointerDown", pauseForReading);
    return () => {
      api.off("pointerDown", pauseForReading);
      window.clearTimeout(resumeTimer.current);
    };
  }, [api, pauseForReading]);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSelected(api.selectedScrollSnap());
      setSnapCount(api.scrollSnapList().length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section ref={sectionRef} id="depoimentos" className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="container-editorial">
        <div className="max-w-3xl mb-12">
          <span className="eyebrow mb-6 block">Famílias atendidas</span>
          <h2 className="font-display text-3xl md:text-[2.75rem] lg:text-5xl leading-[1.1] text-foreground">
            Relatos de quem já esteve com a Aegis
          </h2>
          {nursing && <p className="mt-4 text-base text-muted-foreground">Experiências anteriores de famílias atendidas pela Aegis Care, não específicas de tratamento de feridas.</p>}
        </div>

        <Carousel opts={{ align: "start", loop: true, duration: reducedMotion ? 0 : 60 }} plugins={[autoplay.current]} setApi={setApi} className="w-full" aria-label="Relatos das famílias" onMouseEnter={() => autoplay.current.stop()} onMouseLeave={() => { if (!paused && !reducedMotion && inView && pageVisible) autoplay.current.play(); }} onFocusCapture={() => autoplay.current.stop()}>
          <CarouselContent className="-ml-6 md:-ml-10" aria-live={paused || reducedMotion ? "polite" : "off"}>
            {visibleTestimonials.map((t, index) => (
              <CarouselItem key={index} className={`pl-6 md:pl-10 basis-[88%] sm:basis-1/2 ${nursing ? "lg:basis-1/2" : "lg:basis-1/3"}`}>
                <figure className="flex flex-col h-full border-t border-border pt-10">
                  <span aria-hidden="true" className="font-display text-5xl text-emerald leading-none mb-6">“</span>
                  <blockquote className="font-display text-lg md:text-xl text-foreground leading-[1.5] mb-8 flex-grow">
                    {t.text}
                  </blockquote>
                  <figcaption className="text-sm text-emerald font-semibold">
                    {t.name}
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="flex justify-center gap-1 mt-8" aria-label="Navegação dos relatos">
            {Array.from({ length: snapCount }, (_, index) => (
              <Button
                key={index}
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Ir para o relato ${index + 1}`}
                aria-current={selected === index ? "true" : undefined}
                onClick={() => { pauseForReading(); api?.scrollTo(index); }}
                className="h-11 w-8"
              >
                <span className={`block h-1.5 rounded-full transition-all ${selected === index ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground"}`} />
              </Button>
            ))}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-11 w-11 ml-2"
              aria-label={paused || reducedMotion ? "Reproduzir relatos" : "Pausar relatos"}
              title={reducedMotion ? "Movimento reduzido ativado" : paused ? "Reproduzir relatos" : "Pausar relatos"}
              disabled={reducedMotion}
              onClick={() => { window.clearTimeout(resumeTimer.current); setPaused((value) => !value); }}
            >
              {paused || reducedMotion ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </Button>
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
