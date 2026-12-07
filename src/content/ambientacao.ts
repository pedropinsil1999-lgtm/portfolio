import type { Locale } from "@/i18n/config";
import { ambientes } from "@/content/work";

type Localized = Record<Locale, string>;

/** The ArcelorMittal environmental graphics case. The facts are Pedro's to confirm. */
export const ambientacao = {
  slug: "ambientacao",
  cover: "/work/usina-pedro-graded.webp",
  coverPosition: "50% 26%",
  label: { pt: "Case · Ambientação corporativa", en: "Case · Environmental graphics" },
  title: { pt: "Ambientação", en: "In Place" },
  subtitle: { pt: "ArcelorMittal · Sul Fluminense", en: "ArcelorMittal · Southern Rio" },
  lede: {
    pt: "Painéis, murais e banners para as unidades de Resende e Barra Mansa. Na usina, boa parte das pessoas passa o dia longe de uma tela, então a parede é a mídia: a peça precisa ser lida em segundos, por quem está passando.",
    en: "Panels, murals and banners for the Resende and Barra Mansa plants. At a steel plant many people spend the day away from a screen, so the wall is the medium: the piece has to be read in seconds, by someone walking past.",
  },
  facts: [
    { label: { pt: "Onde", en: "Where" }, value: { pt: "Unidades de Resende e Barra Mansa, RJ", en: "Resende and Barra Mansa plants, Brazil" } },
    { label: { pt: "Quando", en: "When" }, value: { pt: "2025 e 2026", en: "2025 and 2026" } },
    {
      label: { pt: "Meu papel", en: "My role" },
      value: { pt: "Layout, texto e acompanhamento da produção", en: "Layout, copy and production follow-up" },
    },
    {
      label: { pt: "Formato", en: "Format" },
      value: { pt: "Grandes formatos, do banner ao mural", en: "Large formats, from banners to murals" },
    },
  ] as { label: Localized; value: Localized }[],
  challenge: {
    label: { pt: "O desafio", en: "The challenge" },
    title: { pt: "Falar com quem não está no feed.", en: "Reaching people who aren't on the feed." },
    text: {
      pt: "Cada peça tem uma mensagem só, legível de longe, e segue à risca o manual de marca de uma multinacional. Entre o rascunho e a parede há briefing com a área, rodadas de aprovação, arquivo fechado para a gráfica e o prazo da instalação.",
      en: "Each piece carries a single message, readable from a distance, and follows a multinational's brand guidelines to the letter. Between the draft and the wall there is a brief with the area, approval rounds, print-ready files and the installation deadline.",
    },
  },
  process: {
    label: { pt: "Do briefing à parede", en: "From brief to wall" },
    steps: [
      { name: { pt: "Briefing", en: "Brief" }, text: { pt: "O que a área quer que as pessoas sintam ou façam ao passar.", en: "What the area wants people to feel or do as they walk by." } },
      { name: { pt: "Ideia e texto", en: "Idea and copy" }, text: { pt: "Uma frase curta que funciona a alguns metros de distância.", en: "One short line that works from a few metres away." } },
      { name: { pt: "Layout", en: "Layout" }, text: { pt: "Marca, foto e hierarquia pensadas para o tamanho real.", en: "Brand, photo and hierarchy designed for the real size." } },
      { name: { pt: "Aprovação", en: "Approval" }, text: { pt: "Ajustes com a área e com a comunicação até o ok final.", en: "Rounds with the area and with comms until sign-off." } },
      { name: { pt: "No lugar", en: "In place" }, text: { pt: "Arquivo para a gráfica, instalação e foto da peça na parede.", en: "Print files, installation and a photo of the piece on the wall." } },
    ] as { name: Localized; text: Localized }[],
  },
  pieces: {
    label: { pt: "As peças", en: "The pieces" },
    title: { pt: "Instaladas onde os empregados passam todo dia.", en: "Installed where employees walk past every day." },
    items: ambientes,
  },
  takeaway: {
    label: { pt: "O que isso mostra", en: "What it shows" },
    title: { pt: "Criar dentro do processo.", en: "Creating inside the process." },
    text: {
      pt: "Trabalhar com manual de marca, aprovação em mais de uma etapa e produção física me ensinou a entregar peça pronta para o mundo real, não só bonita na tela.",
      en: "Working with brand guidelines, multi-step approvals and physical production taught me to deliver pieces ready for the real world, not just good-looking on screen.",
    },
  },
  cta: { pt: "Ver o case", en: "See the case" },
  back: { pt: "Voltar para trabalhos", en: "Back to work" },
};
