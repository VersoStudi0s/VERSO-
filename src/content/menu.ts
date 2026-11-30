// Tabela comercial 2026 da VERSO*, publicada em /menu.
// Preços, nomes e observações vêm das artes aprovadas e das decisões da equipe
// (docs/superpowers/specs/2026-11-30-menu-digital-design.md). Não invente valores.
// Depois de mudar um preço, atualize as somas em scripts/test-menu-data.mjs.
// Este arquivo não importa nada: o teste de dados o lê direto com o Node.

export type Billing = "avulso" | "mês" | "projeto" | "campanha";

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  /** Em reais. null = sob consulta. */
  price: number | null;
  /** Preço inicial ("a partir de"). */
  from?: boolean;
  billing: Billing;
};

export type MenuCategory = {
  id: string;
  label: string;
  tagline?: string;
  note?: string;
  items: readonly MenuItem[];
};

export type MenuOffer = MenuItem & { subtitle?: string; includes: readonly string[]; badge?: string };

type Row = [name: string, description: string | undefined, price: number | null, extra?: Partial<MenuItem>];

const slug = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const items = (group: string, rows: Row[]): MenuItem[] =>
  rows.map(([name, description, price, extra]) => ({
    id: `${group}-${slug(name)}`,
    name,
    description,
    price,
    billing: "avulso",
    ...extra,
  }));

const monthly = { billing: "mês" } as const;
const from = { from: true } as const;

const hosting = "Conta no nome do cliente; custos de terceiros, se houver, são à parte.";

export const categories: readonly MenuCategory[] = [
  {
    id: "web",
    label: "Desenvolvimento web",
    tagline: "A partir de R$ 60",
    note: `Domínio e integrações à parte. Hospedagem: ${hosting.toLowerCase()}`,
    items: items("web", [
      ["Landing page", "Página única responsiva", 650],
      ["Landing page premium", "Design personalizado e animações", 1200],
      ["Site institucional básico", "Até 4 páginas", 1200],
      ["Site institucional completo", "Até 7 páginas", 2000],
      ["Site portfólio", "Apresentação profissional e projetos", 900],
      ["Página de vendas", "Página focada em conversão", 900],
      ["Cardápio online", "Cardápio digital responsivo", 350],
      ["Catálogo digital", "Até 20 produtos", 180],
      ["Catálogo avançado", "Até 50 produtos", 350],
      ["Loja virtual", "Plataforma pronta, configuração e personalização", 1800],
      ["Manutenção de site", "Pequenos ajustes e atualizações", 120, monthly],
      ["Atualização avulsa", "Alterações pontuais", 60],
    ]),
  },
  {
    id: "branding",
    label: "Branding",
    tagline: "Sua marca, do zero",
    items: items("branding", [
      ["Logotipo", "Logo principal e versão alternativa", 350],
      ["Identidade visual básica", "Logo, paleta e tipografia", 550],
      ["Identidade visual completa", "Logo, variações, paleta, tipografia e aplicações", 900],
      ["Manual de identidade visual", "Guia de utilização da marca", 350],
      ["Redesign de marca", "Atualização de identidade existente", 500],
      ["Cartão de visita", "Frente e verso", 100],
      ["Papelaria corporativa", "Papel timbrado e assinatura de e-mail", 180],
      ["Kit de marca para redes sociais", "Foto de perfil, capas e destaques", 180],
      ["Naming", "Pesquisa e criação de nomes", 300],
    ]),
  },
  {
    id: "social",
    label: "Social media",
    tagline: "Conteúdo que para o dedo",
    items: items("social", [
      [
        "Gestão de redes sociais",
        "Gerenciamos o perfil: criamos as artes, publicamos e respondemos, como uma agência. Gestão de anúncios e verba de mídia à parte.",
        null,
        monthly,
      ],
      ["Post estático", "Uma arte", 55],
      ["Post elaborado", "Design mais detalhado", 75],
      ["Carrossel", "Até 5 páginas", 100],
      ["Carrossel completo", "Até 10 páginas", 150],
      ["Story", "Uma arte", 30],
      ["Pacote de 5 Stories", "Cinco artes", 130],
      ["Capa de Reels", "Uma capa", 35],
      ["Pacote de 5 posts", "Feed", 240],
      ["Pacote de 10 posts", "Feed", 450],
      ["Pacote de 15 posts", "Feed", 650],
      ["Calendário de conteúdo", "Planejamento mensal", 180, monthly],
    ]),
  },
  {
    id: "audiovisual",
    label: "Audiovisual",
    tagline: "Com o seu material",
    note: "Gravação e locução à parte.",
    items: items("audiovisual", [
      ["Edição de vídeo curto", "Até 30 segundos", 120],
      ["Edição de Reels", "Até 60 segundos", 180],
      ["Vídeo promocional", "Até 60 segundos", 250],
      ["Vídeo institucional", "Até 2 minutos", 400],
      ["Legendas para vídeo", "Inserção e sincronização", 50],
      ["Motion graphics simples", "Animação de elementos gráficos", 150],
      ["Vinheta animada", "Abertura ou encerramento", 180],
      ["Pacote de 4 Reels", "Edição de vídeos curtos", 420],
    ]),
  },
  {
    id: "publicidade",
    label: "Publicidade",
    tagline: "Peças, não tráfego",
    note: "Gestão de campanhas e verba de mídia não incluídas.",
    items: items("publicidade", [
      ["Criativo para anúncio", "Uma arte estática", 80],
      ["Criativos em variações", "3 versões da mesma campanha", 180],
      ["Kit de anúncios", "5 peças visuais", 350],
      ["Vídeo para anúncio", "Até 30 segundos", 180],
      ["Vídeo publicitário elaborado", "Até 60 segundos", 300],
      ["Copy para anúncio", "Texto de uma peça", 50],
      ["Pacote de criativos", "5 artes + 2 vídeos", 550],
    ]),
  },
  {
    id: "ui-ux",
    label: "UI/UX",
    tagline: "Tela por tela",
    items: items("ui-ux", [
      ["Wireframe", "Uma tela", 60],
      ["Design de interface", "Uma tela", 100],
      ["Protótipo navegável", "Até 5 telas", 450],
      ["Protótipo completo", "Até 10 telas", 800],
      ["Redesign de interface", "Até 5 telas", 500],
      ["Design System básico", "Componentes e padrões iniciais", 500],
      ["Auditoria visual de interface", "Análise e recomendações", 250],
    ]),
  },
  {
    id: "graficos",
    label: "Materiais gráficos",
    tagline: "Impresso ou digital",
    note: "Impressão à parte.",
    items: items("graficos", [
      ["Flyer digital", "Uma página", 70],
      ["Panfleto impresso", "Frente e verso", 130],
      ["Banner digital", "Uma peça", 80],
      ["Cartaz", "Uma arte", 100],
      ["Cardápio impresso", "Até 2 páginas", 180],
      ["Convite digital", "Uma arte", 70],
      ["E-book", "Diagramação até 10 páginas", 250],
      ["E-book completo", "Diagramação até 30 páginas", 600],
      ["Apresentação comercial", "Até 10 slides", 250],
      ["Apresentação profissional", "Até 20 slides", 450],
      ["Infográfico", "Uma composição", 180],
      ["Rótulo de produto", "Uma proposta visual", 180],
      ["Embalagem", "Design de embalagem simples", 350],
    ]),
  },
  {
    id: "complementares",
    label: "Complementares",
    tagline: "Os detalhes que faltam",
    items: items("complementares", [
      ["Assinatura de e-mail profissional", "Uma assinatura", 60],
      ["Configuração de perfil comercial", "Instagram ou Facebook", 120],
      ["Organização de destaques do Instagram", "Capas e organização", 100],
      ["QR Code personalizado", "Um QR Code", 40],
      ["Link na bio personalizado", "Página simples de links", 150],
      ["Página de links personalizada", "Página de links com a marca", 180],
      ["Configuração do Google Meu Negócio", "Configuração básica", 150],
      ["Configuração de domínio e hospedagem", "Configuração técnica", 120],
      ["Formulário de contato", "Configuração no site", 100],
      ["Integração de WhatsApp ao site", "Botão ou link direto", 80],
      ["Consultoria visual de presença digital", "Análise e recomendações", 180],
    ]),
  },
];

export const packages: readonly MenuOffer[] = [
  {
    id: "start",
    name: "START",
    subtitle: "Presença Digital",
    price: 650,
    billing: "projeto",
    includes: ["Landing page básica", "Botão de WhatsApp", "Links para redes", "Layout responsivo"],
  },
  {
    id: "brand",
    name: "BRAND",
    subtitle: "Identidade de Marca",
    price: 850,
    billing: "projeto",
    includes: ["Logotipo e variações", "Paleta", "Tipografia", "Cartão de visita", "Kit para redes"],
  },
  {
    id: "social-pack",
    name: "SOCIAL",
    subtitle: "Conteúdo Digital",
    price: 550,
    billing: "mês",
    includes: ["8 posts", "5 Stories", "2 capas de Reels", "Identidade consistente"],
  },
  {
    id: "business",
    name: "BUSINESS",
    subtitle: "Negócio Digital",
    price: 1400,
    billing: "projeto",
    badge: "Mais completo",
    includes: ["Identidade visual básica", "Landing page", "Catálogo até 20 produtos", "WhatsApp"],
  },
  {
    id: "ads",
    name: "ADS",
    subtitle: "Divulgação",
    price: 550,
    billing: "campanha",
    includes: ["5 criativos estáticos", "2 vídeos curtos", "Textos", "Variações para teste"],
  },
];

export const supportPlans: readonly MenuOffer[] = [
  {
    id: "essencial",
    name: "Essencial",
    price: 89,
    billing: "mês",
    includes: ["Backup semanal", "Atualizações de segurança", "Até 1h de ajustes por mês", "Resposta em até 48h úteis"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 179,
    billing: "mês",
    badge: "Mais pedido",
    includes: [
      "Backup diário",
      "Aviso se o site sair do ar",
      "Até 3h de ajustes por mês",
      "Relatório mensal",
      "Resposta em até 24h úteis",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 349,
    billing: "mês",
    includes: [
      "Tudo do plano Pro",
      "Até 8h de ajustes e melhorias",
      "Prioridade no atendimento",
      "Resposta em até 12h úteis",
    ],
  },
];

export const supportNotes: readonly string[] = [
  "Para sites e apps feitos pela VERSO*.",
  "Plano anual: pague 10 meses, leve 12. Sem fidelidade.",
  `Hospedagem: ${hosting.toLowerCase()}`,
  "Domínio: pago por você, cerca de R$ 40/ano.",
];

export const assistance: MenuCategory = {
  id: "assistencia",
  label: "Assistência avulsa",
  tagline: "Serviços pontuais, sem plano mensal",
  note: "Urgência (mesmo dia): +50%. Sites de terceiros: sob análise. Domínio: pago por você, cerca de R$ 40/ano.",
  items: items("assistencia", [
    ["Hora técnica", undefined, 60],
    ["Correção de erro simples", undefined, 80, from],
    ["Troca de textos e imagens (até 5)", undefined, 50],
    ["Nova página no site", undefined, 250, from],
    ["Ajuste da versão para celular", undefined, 120],
    ["Publicação: domínio, DNS e hospedagem", undefined, 80],
    ["Configuração de e-mail profissional", undefined, 100],
    ["Certificado SSL (HTTPS)", undefined, 50],
    ["Migração de hospedagem", undefined, 200],
    ["Restauração de backup", undefined, 100],
    ["Otimização de velocidade", undefined, 200],
    ["Revisão de segurança básica", undefined, 300],
  ]),
};

export const customSystems: MenuItem = {
  id: "sistemas-sob-medida",
  name: "Sistemas sob medida",
  description: "Para rotinas que hoje vivem em planilha ou caderno: cadastros, agendamentos, painéis de controle.",
  price: null,
  billing: "projeto",
};

export const terms: readonly { label: string; value: string }[] = [
  { label: "Pagamento", value: "50% para começar, 50% na entrega" },
  { label: "Ajustes", value: "Até 2 rodadas incluídas" },
  { label: "Validade", value: "Orçamento válido por 15 dias" },
  { label: "Prazo", value: "Combinado por escrito antes de começar" },
  { label: "À parte", value: "Domínio, anúncios e licenças" },
  { label: "Hospedagem", value: hosting },
];

export const surcharges: readonly { label: string; value: string }[] = [
  { label: "Entrega urgente", value: "+30%" },
  { label: "Complexidade elevada", value: "+20% a 40%" },
  { label: "Rodada extra de ajustes", value: "+10% a 20%" },
  { label: "Arquivos editáveis", value: "+20%" },
  { label: "Mudança de briefing", value: "Novo orçamento" },
];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const formatPrice = ({ price, from }: Pick<MenuItem, "price" | "from">) =>
  price === null ? "Sob consulta" : `${from ? "a partir de " : ""}${brl.format(price)}`;
