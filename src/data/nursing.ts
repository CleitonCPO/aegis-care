export const nursingQuoteUrl = `https://wa.me/5511920067183?text=${encodeURIComponent("Olá! Acessei o site da Aegis Care e gostaria de solicitar um orçamento para atendimento de enfermagem domiciliar.")}`;
export const serviceRegions = ["São Paulo capital", "ABC", "Grande São Paulo"];
export const founderCredentials = ["Enfermeiro", "Especialista em Gerontologia", "Pós-graduado em Feridas e Curativos"];
export const careSteps = [
  { title: "Avaliação na sua casa", text: "Conhecemos você, avaliamos a ferida e entendemos suas necessidades." },
  { title: "Um plano para o seu cuidado", text: "Na primeira avaliação, definimos a frequência dos curativos, as visitas e as orientações necessárias." },
  { title: "Cuidado e acompanhamento", text: "Realizamos os curativos e reavaliamos o plano conforme a evolução e a necessidade de cada pessoa." },
];
export const nursingServices = [
  { title: "Avaliação de feridas", text: "Avaliação das características da ferida e das condições da pessoa para planejar os cuidados e os materiais necessários." },
  { title: "Curativos domiciliares", text: "Curativos realizados por enfermeiro em casa, com escolha de coberturas e orientações conforme a avaliação individual." },
  { title: "Lesões por pressão", text: "Avaliação da lesão, cuidado com a pele e orientações para reduzir a pressão na região, conforme as necessidades identificadas." },
  { title: "Úlceras venosas", text: "Avaliação e curativos para lesões relacionadas à circulação venosa, com planejamento conforme as condições clínicas." },
  { title: "Feridas relacionadas ao diabetes", text: "Avaliação da ferida e cuidados locais, com atenção a sinais que exigem encaminhamento e acompanhamento médico." },
  { title: "Feridas cirúrgicas", text: "Cuidados com a ferida após cirurgia, respeitando as orientações da equipe responsável e observando sua evolução." },
  { title: "Cuidados com estomias", text: "Orientação e cuidados com colostomias e outras estomias, incluindo atenção à pele ao redor e aos dispositivos utilizados." },
  { title: "Outros procedimentos de enfermagem", text: "Consulte a disponibilidade. A realização depende da avaliação e das condições técnicas e regulatórias de cada atendimento." },
];
export const nursingFaqs = [
  { question: "Onde a Aegis Care atende?", answer: "Atendemos São Paulo capital, ABC e Grande São Paulo. O foco é a casa do paciente. Também podemos atender em hospitais e residenciais, conforme disponibilidade e autorização da instituição. Confirmamos o atendimento pelo endereço e pela agenda." },
  { question: "Como funcionam as visitas e a frequência dos curativos?", answer: "As visitas são acordadas conforme a necessidade de cada pessoa. Na primeira avaliação, elaboramos o plano de atendimento: a frequência dos curativos, quantas visitas são necessárias e as orientações para os cuidados entre os atendimentos. Esse plano é reavaliado conforme a evolução." },
  { question: "Quem realiza os curativos?", answer: "Os curativos são realizados por enfermeiro. O cuidado é conduzido por Cleiton Oliveira, enfermeiro, especialista em Gerontologia e pós-graduado em Feridas e Curativos." },
  { question: "Como funciona a avaliação de uma ferida?", answer: "O enfermeiro observa localização, dimensões, profundidade, tecidos, exsudato e pele ao redor, considerando também as informações clínicas da pessoa. A avaliação orienta o planejamento dos cuidados." },
  { question: "Quais tipos de feridas são atendidos?", answer: "Avaliamos lesões por pressão, úlceras venosas, feridas relacionadas ao diabetes e feridas cirúrgicas. A indicação dos cuidados depende da avaliação individual; quando necessário, orientamos o encaminhamento médico." },
  { question: "Preciso comprar os materiais do curativo?", answer: "Os materiais necessários são definidos após conhecer a necessidade. A proposta informa os materiais previstos e o que está incluído antes da aprovação." },
  { question: "Como é definido o valor do atendimento?", answer: "O orçamento considera a avaliação necessária, os cuidados, os materiais e o deslocamento previstos. Os valores são apresentados antes da aprovação, sem preço padronizado para todas as feridas." },
  { question: "Posso solicitar apenas um curativo?", answer: "Sim, você pode solicitar um atendimento pontual. O enfermeiro avalia a necessidade e orienta se há indicação de acompanhamento." },
  { question: "A Aegis Care atende pessoas idosas?", answer: "Sim. Atendemos adultos e pessoas idosas que precisam de avaliação de feridas ou cuidados de enfermagem em casa, respeitando a autonomia e a história de cada pessoa." },
  { question: "Como solicitar um orçamento?", answer: "Clique em SOLICITAR ORÇAMENTO para conversar no WhatsApp. Informe sua necessidade e o endereço de atendimento para consultar a disponibilidade e receber orientação sobre os próximos passos." },
];

export const laserTherapy = {
 title: "Laserterapia no cuidado de feridas",
 text: "A fotobiomodulação utiliza luz de baixa intensidade como recurso complementar ao cuidado de feridas. A indicação e os parâmetros dependem da avaliação individual por profissional capacitado.",
 caution: "Não substitui os curativos, o controle das causas da ferida ou o acompanhamento médico quando necessário. Não há garantia de cicatrização nem prazo igual para todas as pessoas.",
 availability: "Consulte a indicação e a disponibilidade com a Aegis Care antes de agendar.",
 source: "https://www.cofen.gov.br/resolucao-cofen-no-787-de-21-de-agosto-de-2025/",
};
nursingFaqs.push({ question: "O que é a laserterapia no cuidado de feridas?", answer: `${laserTherapy.text} ${laserTherapy.caution} ${laserTherapy.availability}` });
