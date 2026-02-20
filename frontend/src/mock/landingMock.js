// Mock FAQ data
export const faqData = [
  {
    id: 1,
    question: "Meu cliente precisa baixar aplicativo?",
    answer: "Não. O agendamento acontece pelo WhatsApp."
  },
  {
    id: 2,
    question: "Como funciona o pagamento?",
    answer: "O cliente pode pagar online no momento da reserva ou escolher pagar presencialmente na quadra. Você marca como 'pendente' e controla tudo pelo painel."
  },
  {
    id: 3,
    question: "Funciona com mais de uma quadra?",
    answer: "Sim. Você gerencia várias quadras com separação e visão clara da operação."
  },
  {
    id: 4,
    question: "Eu consigo controlar pagamentos?",
    answer: "Sim. Você acompanha status (pago/pendente) tanto de pagamentos online quanto presenciais, tudo em um único painel organizado."
  },
  {
    id: 5,
    question: "Isso substitui planilhas e caderno?",
    answer: "Sim. O VaiTerPlay centraliza agenda, clientes e operação em um único sistema."
  },
  {
    id: 6,
    question: "Como eu começo?",
    answer: "É só preencher o formulário ou chamar no WhatsApp para ver uma demonstração."
  }
];

// Mock form submit function
export const mockFormSubmit = async (formData) => {
  // Simula delay de API
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Salva no localStorage para demonstração
  const submissions = JSON.parse(localStorage.getItem('contactFormSubmissions') || '[]');
  submissions.push({
    ...formData,
    submittedAt: new Date().toISOString()
  });
  localStorage.setItem('contactFormSubmissions', JSON.stringify(submissions));
  
  return {
    success: true,
    message: `Obrigado, ${formData.nome}! Entraremos em contato pelo WhatsApp em breve.`
  };
};
