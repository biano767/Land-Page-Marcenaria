export interface Project {
  id: string;
  title: string;
  category: 'Cozinha' | 'Dormitório' | 'Banheiro' | 'Corporativo' | 'Peças Especiais';
  description: string;
  imageUrl: string;
  dimensions?: string;
  woodType?: string;
  featured: boolean;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budgetRange: string;
  timeline: string; // Urgência
  customDescription: string;
  status: 'Pendente' | 'Em Contato' | 'Fechado' | 'Arquivado';
  score: number; // 0 to 100 calculated by the algorithm
  scoreLabel: 'Quente (Alta Prioridade)' | 'Morno (Médio)' | 'Frio (Informativo)';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  projectType: string;
}
