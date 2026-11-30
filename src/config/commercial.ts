// Condições comerciais exibidas no site. Nada aqui é regra automática:
// cada proposta define seus próprios valores.

export const commercial = {
  freePrototype: {
    includes: [
      "Uma tela ou uma proposta visual inicial",
      "Direção de cores, tipografia e layout",
      "Uma rodada de ajuste dentro do que foi combinado",
    ],
    excludes: [
      "Desenvolvimento funcional ou site no ar",
      "Entrega de código-fonte ou arquivos editáveis",
      "Projeto completo antes da contratação",
    ],
  },
} as const;

export const downPaymentText = () => "Pagamento: 50% para começar e 50% na entrega.";
