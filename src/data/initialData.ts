import { Project, Testimonial, Lead } from '../types';

export const initialProjects: Project[] = [
  {
    id: 'p1',
    title: 'Cozinha Planejada Minimalista Rovere',
    category: 'Cozinha',
    description: 'Cozinha sob medida projetada para otimização máxima de espaço. Armários em MDF Rovere com frentes em laca cinza fosco, gavetas com amortecimento blum, dobradiças invisíveis e iluminação em LED embutida nas prateleiras suspensas.',
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    dimensions: '4.50m x 2.80m',
    woodType: 'MDF Rovere & Acabamento em Laca Cinza',
    featured: true,
    createdAt: '2026-05-10T10:00:00Z',
  },
  {
    id: 'p2',
    title: 'Painel e Home Theater Ripado Freijó',
    category: 'Dormitório',
    description: 'Painel ripado do piso ao teto em MDF Freijó natural com rack suspenso integrado. Possui gavetas ocultas com abertura por toque (push-to-open) e passagem oculta de fiação.',
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    dimensions: '3.20m x 2.60m',
    woodType: 'MDF Premium Freijó',
    featured: true,
    createdAt: '2026-06-15T14:30:00Z',
  },
  {
    id: 'p3',
    title: 'Gabinete de Banheiro Flutuante em Angelim',
    category: 'Banheiro',
    description: 'Gabinete suspenso com tratamento especial anti-umidade. Cuba esculpida e portas com encaixes em meia-esquadria de precisão, mantendo os veios naturais da madeira alinhados.',
    imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80',
    dimensions: '1.40m x 0.60m x 0.50m',
    woodType: 'Madeira Maciça de Angelim',
    featured: false,
    createdAt: '2026-04-20T09:15:00Z',
  },
  {
    id: 'p4',
    title: 'Mesa de Reunião Presidencial Orgânica',
    category: 'Corporativo',
    description: 'Mesa corporativa de alto padrão para sala de reuniões. Tampo confeccionado em prancha única com bordas orgânicas preservadas (live edge) e pés de ferro em pintura eletrostática preta.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    dimensions: '2.80m x 1.10m x 0.75m',
    woodType: 'Prancha de Madeira Maciça de Jatobá',
    featured: true,
    createdAt: '2026-07-01T17:00:00Z',
  },
  {
    id: 'p5',
    title: 'Mesa Resinada Rústica com Vidro Líquido',
    category: 'Peças Especiais',
    description: 'Peça de design exclusivo. Tampo de madeira de demolição estabilizada com preenchimento central em resina epóxi translúcida azul cobalto (efeito rio) e acabamento polido de alto brilho.',
    imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    dimensions: '1.80m x 0.90m',
    woodType: 'Madeira de Demolição (Pinho de Riga) e Epóxi',
    featured: false,
    createdAt: '2026-02-18T11:45:00Z',
  },
  {
    id: 'p6',
    title: 'Closet Walk-In Inteligente sob Medida',
    category: 'Dormitório',
    description: 'Closet planejado aberto com divisões inteligentes: cabideiros basculantes hidráulicos, gaveteiros com visor em vidro temperado, nichos para calçados com fundo recuado e iluminação pontual de cortesia.',
    imageUrl: 'https://images.unsplash.com/photo-1558882224-cca166733365?auto=format&fit=crop&w=800&q=80',
    dimensions: '3.80m x 2.40m',
    woodType: 'MDF Carvalho Avelã',
    featured: true,
    createdAt: '2026-07-10T15:20:00Z',
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Roberto Camargo',
    role: 'Arquiteto de Interiores',
    text: 'A Silvestre Marcenaria é minha principal parceira de projetos. O cuidado milimétrico que o pai ensinou e a precisão tecnológica que o filho implementou com maquinário CNC moderno garante que cada junção seja perfeita. Recomendo de olhos fechados.',
    rating: 5,
    projectType: 'Cozinha Planejada'
  },
  {
    id: 't2',
    name: 'Cláudia Mendonça',
    role: 'Proprietária de Residência',
    text: 'Fizemos toda a mobília da nossa nova casa com eles. Desde o primeiro atendimento, explicando a história da família e demonstrando o amor pela madeira, até a entrega super pontual. O painel ripado de freijó é a estrela da nossa sala!',
    rating: 5,
    projectType: 'Painel Ripado & Closet'
  },
  {
    id: 't3',
    name: 'Guilherme Sampaio',
    role: 'CEO da TechCorp',
    text: 'Buscávamos uma mesa de reunião monumental que demonstrasse solidez e elegância para nosso conselho. A prancha inteiriça de Jatobá entregue pela Silvestre é uma obra de arte viva. Todos os clientes que entram elogiam o trabalho.',
    rating: 5,
    projectType: 'Mesa de Reunião Maciça'
  }
];

export const initialLeads: Lead[] = [
  {
    id: 'l1',
    name: 'Mariana Azevedo',
    email: 'mariana.azevedo@gmail.com',
    phone: '(11) 98765-4321',
    projectType: 'Cozinha e Área de Serviço Integrada',
    budgetRange: 'R$ 25.000 - R$ 50.000',
    timeline: 'Imediato (Dentro de 1 mês)',
    customDescription: 'Gostaria de fechar o projeto da minha cozinha planejada com urgência, pois a reforma civil já está terminando e preciso da mobília para mudar.',
    status: 'Pendente',
    score: 95,
    scoreLabel: 'Quente (Alta Prioridade)',
    createdAt: '2026-07-16T14:22:00Z',
  },
  {
    id: 'l2',
    name: 'Felipe Santana',
    email: 'felipe.santana@outlook.com',
    phone: '(11) 91234-5678',
    projectType: 'Móveis Corporativos (Escritório Completo)',
    budgetRange: 'Mais de R$ 50.000',
    timeline: 'De 2 a 3 meses',
    customDescription: 'Estamos expandindo nossa sede e precisamos de 12 estações de trabalho em MDF, além de painéis acústicos de madeira e balcão de recepção.',
    status: 'Em Contato',
    score: 85,
    scoreLabel: 'Quente (Alta Prioridade)',
    createdAt: '2026-07-15T09:05:00Z',
  },
  {
    id: 'l3',
    name: 'Patrícia Vieira',
    email: 'patty.vieira@hotmail.com',
    phone: '(11) 99887-6655',
    projectType: 'Criado-mudo customizado',
    budgetRange: 'Até R$ 5.000',
    timeline: 'Sem pressa / Apenas orçando',
    customDescription: 'Estou pesquisando valores para um pequeno criado mudo com encaixe para carregar celular e gaveta pequena com puxador clássico.',
    status: 'Pendente',
    score: 40,
    scoreLabel: 'Frio (Informativo)',
    createdAt: '2026-07-14T18:40:00Z',
  }
];
