import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/gtag";
import { useWhatsAppLink } from "@/lib/region";

const ContactSection = () => {
  const whatsAppLink = useWhatsAppLink();
  return (
    <section id="contato" className="py-16 md:py-24 bg-background">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <span className="eyebrow mb-6 block">Conversar</span>
            <h2 className="font-display text-3xl md:text-[2.75rem] lg:text-5xl leading-[1.1] text-foreground mb-10">
              Quer ver quem ama bem cuidado, em casa e perto da família?
            </h2>
            <p className="text-lg text-muted-foreground leading-[1.8] mb-12 max-w-xl prose-justified">
              Fale com a nossa equipe. Sem compromisso, sem letras miúdas com verdade e acolhimento.
            </p>

            <div className="space-y-px bg-border max-w-xl">
              <a
                href="tel:+5511920067183"
                className="group flex items-center gap-6 bg-background p-6 hover:bg-[hsl(var(--cream))] transition-colors duration-500"
              >
                <Phone className="w-5 h-5 text-[hsl(var(--teal-deep))]" />
                <div>
                  <p className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground mb-1">
                    Telefone · WhatsApp
                  </p>
                  <p className="font-display text-xl text-foreground">(11) 92006-7183</p>
                </div>
              </a>

              <a
                href="mailto:contato@aegiscare.com.br"
                className="group flex items-center gap-6 bg-background p-6 hover:bg-[hsl(var(--cream))] transition-colors duration-500"
              >
                <Mail className="w-5 h-5 text-[hsl(var(--teal-deep))]" />
                <div className="min-w-0">
                  <p className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground mb-1">
                    E-mail
                  </p>
                  <p className="font-display text-lg text-foreground break-all">
                    contato@aegiscare.com.br
                  </p>
                </div>
              </a>
            </div>

            <a
              href={whatsAppLink("https://api.whatsapp.com/send/?phone=5511920067183&text=Ol%C3%A1%20Aegis%20Care%2C%20gostaria%20de%20conversar%20sobre%20assist%C3%AAncia%20domiciliar%20para%20meu%20familiar.&type=phone_number&app_absent=0")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsAppClick}
              className="inline-block mt-12"
            >
              <Button variant="cta" size="xl" className="gap-3">
                <MessageCircle className="w-5 h-5" />
                Iniciar conversa
              </Button>
            </a>
          </div>


        </div>
      </div>
    </section>
  );
};

export default ContactSection;
