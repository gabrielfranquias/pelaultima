
import { Franchise } from './types';

export const MOCK_FRANCHISES: Franchise[] = [
  {
    name: "Açaí Power",
    segment: "Alimentação",
    investment: 80000,
    faturamentoMedio: 40000,
    tempoDeRetorno: 18, // months
    modeloNegocio: 'Quiosque',
    localizacao: ['Sudeste', 'Nordeste'],
    description: "Franquia de açaí e lanches naturais com foco em vida saudável.",
    imageUrl: "https://picsum.photos/seed/acai/400/300"
  },
  {
    name: "Burguer Express",
    segment: "Alimentação",
    investment: 150000,
    faturamentoMedio: 70000,
    tempoDeRetorno: 24,
    modeloNegocio: 'Loja Física',
    localizacao: ['Brasil Todo'],
    description: "Hambúrgueres artesanais com entrega rápida e conceito moderno.",
    imageUrl: "https://picsum.photos/seed/burguer/400/300"
  },
    {
    name: "Pizza Crocante",
    segment: "Alimentação",
    investment: 120000,
    faturamentoMedio: 55000,
    tempoDeRetorno: 22,
    modeloNegocio: 'Loja Física',
    localizacao: ['Sul', 'Sudeste'],
    description: "Pizzaria com foco em delivery e massas de fermentação natural.",
    imageUrl: "https://picsum.photos/seed/pizza/400/300"
  },
  {
    name: "Lava Rápido Eco",
    segment: "Serviços",
    investment: 50000,
    faturamentoMedio: 25000,
    tempoDeRetorno: 16,
    modeloNegocio: 'Loja Física',
    localizacao: ['Brasil Todo'],
    description: "Serviços de limpeza automotiva ecológica com uso mínimo de água.",
    imageUrl: "https://picsum.photos/seed/carwash/400/300"
  },
  {
    name: "Repara Tudo",
    segment: "Serviços",
    investment: 70000,
    faturamentoMedio: 35000,
    tempoDeRetorno: 20,
    modeloNegocio: 'Home Office',
    localizacao: ['Brasil Todo'],
    description: "Franquia de 'marido de aluguel' para pequenos reparos residenciais.",
    imageUrl: "https://picsum.photos/seed/repairs/400/300"
  },
  {
    name: "Mente Brilhante",
    segment: "Educação",
    investment: 120000,
    faturamentoMedio: 60000,
    tempoDeRetorno: 24,
    modeloNegocio: 'Loja Física',
    localizacao: ['Sudeste', 'Centro-Oeste'],
    description: "Escola de reforço escolar e cursos de desenvolvimento para crianças.",
    imageUrl: "https://picsum.photos/seed/education/400/300"
  },
  {
    name: "Idioma Global",
    segment: "Educação",
    investment: 200000,
    faturamentoMedio: 90000,
    tempoDeRetorno: 28,
    modeloNegocio: 'Loja Física',
    localizacao: ['Brasil Todo'],
    description: "Escola de idiomas com metodologia inovadora e intercâmbio.",
    imageUrl: "https://picsum.photos/seed/language/400/300"
  },
  {
    name: "Corpo em Forma",
    segment: "Saúde e Beleza",
    investment: 250000,
    faturamentoMedio: 100000,
    tempoDeRetorno: 30,
    modeloNegocio: 'Loja Física',
    localizacao: ['Sul', 'Sudeste'],
    description: "Estúdio de treinamento funcional e bem-estar.",
    imageUrl: "https://picsum.photos/seed/fitness/400/300"
  },
  {
    name: "Beleza Pura",
    segment: "Saúde e Beleza",
    investment: 180000,
    faturamentoMedio: 75000,
    tempoDeRetorno: 24,
    modeloNegocio: 'Loja Física',
    localizacao: ['Brasil Todo'],
    description: "Salão de beleza e estética com produtos orgânicos.",
    imageUrl: "https://picsum.photos/seed/beauty/400/300"
  },
    {
    name: "Meu Pet Feliz",
    segment: "Serviços",
    investment: 95000,
    faturamentoMedio: 45000,
    tempoDeRetorno: 22,
    modeloNegocio: 'Loja Física',
    localizacao: ['Norte', 'Nordeste'],
    description: "Pet shop com serviços de banho, tosa e venda de produtos.",
    imageUrl: "https://picsum.photos/seed/pet/400/300"
  }
];

export const REGIONS = ['Qualquer', 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'];
export const BUSINESS_MODELS = ['Qualquer', 'Loja Física', 'Quiosque', 'Home Office'];


export const LOADING_MESSAGES = [
  "Analisando seu DNA empreendedor...",
  "Mapeando seu perfil para histórias de sucesso...",
  "Cruzando seus traços com oportunidades de mercado...",
  "Gerando insights para sua jornada...",
  "Preparando seu relatório personalizado...",
];

export const ADVANTAGES_FRANCHISING = [
  "Modelo de Negócio Comprovado: Você recebe as 'fórmulas' que já deram certo, um passo a passo para executar os procedimentos.",
  "Força da Rede: Benefícios como poder de compra junto a fornecedores e aprendizado com outros franqueados.",
  "Marca Reconhecida: Uma boa reputação ajuda a alavancar a maturidade do seu negócio mais rapidamente.",
  "Treinamento e Suporte: A franqueadora oferece suporte contínuo em áreas como marketing, operações e gestão.",
  "Acesso a Financiamento: É mais fácil obter crédito em programas de empreendedorismo de bancos por ser um modelo de menor risco."
];

export const DISADVANTAGES_FRANCHISING = [
  "Menor Autonomia: Se você tem um perfil muito empreendedor, a falta de autonomia para mudanças pode ser um conflito.",
  "Limitação Geográfica: Sua atuação é restrita a um território específico determinado em contrato.",
  "Fornecedores Homologados: Você será obrigado a comprar de fornecedores específicos, limitando seu poder de escolha.",
  "Criatividade Limitada: Deve-se operar dentro das diretrizes e padrões da marca, com pouca liberdade para inovar.",
  "Dependência do Franqueador: O sucesso do seu negócio está diretamente ligado às decisões e ao sucesso da franqueadora."
];

export const QUESTIONS_FOR_FRANCHISOR = [
  "Como é a remuneração da franqueadora (royalties, fundo de propaganda) e sobre qual índice ela é aplicada?",
  "Qual o plano de expansão da marca e há quanto tempo ela está no mercado?",
  "Como funciona o abastecimento da unidade? Existe uma central de compras ou a negociação é direta com fornecedores?",
  "Que tipo de suporte (treinamentos, manuais, visitas de consultores) a franqueadora oferece para a rede?",
  "Como os franqueados atuais avaliam o resultado do negócio? Eles já tiveram retorno do investimento?",
  "Quais são as regras de sucessão e repasse de franquia?",
  "A marca já teve unidades fechadas? Se sim, por quais motivos?",
  "Quais são os maiores desafios do negócio e os pontos em que o franqueado precisa ficar mais atento?"
];

export const SUCCESS_TIPS = [
  "Pesquise Muito: Leia profundamente a COF (Circular de Oferta de Franquia) e entenda todas as 'regras do jogo'.",
  "Siga o Sistema: Um dos principais benefícios da franquia é o acesso a um modelo comprovado. Siga os procedimentos.",
  "Construa um Bom Time: Sua equipe é o coração da empresa. Mantenha-a motivada, direcionada e orientada.",
  "Gerencie suas Finanças: Monitore despesas, gerencie o estoque e projete seu fluxo de caixa com cuidado.",
  "Aprenda com a Rede: Converse com outros franqueados para trocar informações e conselhos valiosos.",
  "Foque no Cliente: Um excelente atendimento e a rápida resolução de problemas constroem uma base de clientes fiéis."
];
