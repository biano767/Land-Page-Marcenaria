import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  MessageSquare, 
  Star, 
  Sparkles, 
  Hammer, 
  Cpu, 
  Compass, 
  CheckCircle, 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  DollarSign, 
  FileText 
} from 'lucide-react';
import { Project, Testimonial, Lead } from '../types';
import Logo from './Logo';

interface MarcenariaPageProps {
  projects: Project[];
  testimonials: Testimonial[];
  onSubmitLead: (newLead: Omit<Lead, 'id' | 'createdAt' | 'status' | 'score' | 'scoreLabel'>) => void;
  setActiveTab: (tab: 'marcenaria' | 'portfolio' | 'admin') => void;
}

export default function MarcenariaPage({ projects, testimonials, onSubmitLead, setActiveTab }: MarcenariaPageProps) {
  // Budget Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [projectType, setProjectType] = useState('Cozinha Completa');
  const [budgetRange, setBudgetRange] = useState('R$ 15.000 - R$ 35.000');
  const [timeline, setTimeline] = useState('De 2 a 3 meses');
  const [readiness, setReadiness] = useState('Tenho apenas ideias/rascunhos');
  const [customDescription, setCustomDescription] = useState('');
  
  const [submitted, setSubmitted] = useState(false);
  const [calculatedScore, setCalculatedScore] = useState<number | null>(null);
  const [calculatedLabel, setCalculatedLabel] = useState<string>('');

  // Only take featured projects
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);

  // Simple Lead scoring function for transparent client visualization (interactive)
  const calculateLeadQuality = (budget: string, time: string, ready: string) => {
    let score = 0;
    
    // Timeline score (max 40)
    if (time.includes('Imediato')) score += 40;
    else if (time.includes('2 a 3 meses')) score += 25;
    else score += 10;

    // Readiness score (max 30)
    if (ready.includes('projeto arquitetônico pronto')) score += 30;
    else if (ready.includes('ideias/rascunhos')) score += 20;
    else score += 10;

    // Budget score (max 30)
    if (budget.includes('Mais de R$ 50.000') || budget.includes('R$ 35.000 - R$ 75.000') || budget.includes('Acima de R$ 75.000')) score += 30;
    else if (budget.includes('R$ 25.000 - R$ 50.000') || budget.includes('R$ 15.000 - R$ 35.000')) score += 20;
    else if (budget.includes('R$ 5.000 - R$ 15.000')) score += 15;
    else score += 5;

    let label: 'Quente (Alta Prioridade)' | 'Morno (Médio)' | 'Frio (Informativo)' = 'Frio (Informativo)';
    if (score >= 70) label = 'Quente (Alta Prioridade)';
    else if (score >= 45) label = 'Morno (Médio)';

    return { score, label };
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formPhone) return;

    // Call submit lead to store in parent state / localStorage
    onSubmitLead({
      name: formName,
      email: formEmail,
      phone: formPhone,
      projectType,
      budgetRange,
      timeline: `${timeline} (${readiness})`,
      customDescription,
    });

    const { score, label } = calculateLeadQuality(budgetRange, timeline, readiness);
    setCalculatedScore(score);
    setCalculatedLabel(label);
    setSubmitted(true);

    // Reset fields after some seconds
    setTimeout(() => {
      // Keep it true but allow viewing results
    }, 1000);
  };

  const resetForm = () => {
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setCustomDescription('');
    setSubmitted(false);
    setCalculatedScore(null);
  };

  return (
    <div className="bg-[#FDFBF7] text-[#3E322D]" id="marcenaria-page-root">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-white border-b border-brand-border" id="hero-section">
        {/* Subtle, thin geometric line accents */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full border border-brand-border/40 -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full border border-brand-border/40 -ml-20 -mb-20 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6" id="hero-content">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="inline-flex items-center space-x-2 bg-brand-green/10 border border-brand-green/20 px-3.5 py-1.5 text-brand-green-dark font-sans text-[10px] uppercase tracking-[0.2em] font-bold">
                  <Sparkles className="h-3.5 w-3.5 text-brand-green" />
                  <span>Móveis Planejados de Alto Padrão</span>
                </div>
                <div className="flex items-center space-x-2 border-l border-brand-border sm:pl-3 py-1 text-brand-taupe">
                  <Logo size="sm" showText={false} className="h-5 w-5 text-brand-green" />
                  <span className="font-mono text-[9px] uppercase tracking-widest font-semibold text-brand-green-dark">Silvestre Marcenaria</span>
                </div>
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight text-brand-brown-dark font-normal italic" id="hero-heading">
                O Legado de um Pai, <br />
                <span className="text-brand-green not-italic font-medium">a Visão de um Filho.</span>
              </h1>
              
              <p className="text-sm sm:text-base text-brand-taupe leading-relaxed font-sans max-w-xl">
                Unimos a tradição do acabamento feito à mão, herdada de pai para filho, com a precisão cirúrgica de maquinários CNC modernos. Criamos móveis sob medida que contam histórias e transformam lares.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href="#orcamento-inteligente"
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-brand-brown-dark text-white font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-brand-brown transition-all duration-300 cursor-pointer"
                >
                  <span>Pedir Orçamento</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  onClick={() => setActiveTab('portfolio')}
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-transparent text-brand-brown-dark border border-brand-border font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-brand-brown hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <span>Ver Portfólio</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-brand-border max-w-md font-sans" id="hero-metrics">
                <div>
                  <p className="text-3xl sm:text-4xl font-serif text-brand-brown italic font-normal">40+</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe mt-1 leading-tight">Anos de Tradição</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-serif text-brand-brown italic font-normal">1.2k+</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe mt-1 leading-tight">Projetos Entregues</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-serif text-brand-brown italic font-normal">100%</p>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe mt-1 leading-tight">Madeira Certificada</p>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Column - Replicating beautiful carpentry details with Clean Minimalism */}
            <div className="lg:col-span-5 relative" id="hero-graphic">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Logo Container with thin border, no heavy shadow */}
                <div className="overflow-hidden border border-brand-border relative z-10 aspect-[4/3] sm:aspect-square bg-[#FCFBF7] flex flex-col items-center justify-center p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(#e2dfd5_1px,transparent_1px)] [background-size:16px_16px] opacity-50 pointer-events-none" />
                  <Logo size="xl" showText={true} className="relative z-10" />
                  
                  {/* Floating minimalist badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 border border-brand-border p-4 text-brand-brown-dark flex items-center space-x-3 z-20">
                    <div className="bg-brand-green p-2.5 text-white">
                      <Hammer className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-taupe">Artesanal & Digital</h4>
                      <p className="text-xs text-brand-brown-dark font-medium font-sans mt-0.5">Acabamento manual clássico impecável</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. OUR STORY & LEGACY */}
      <section className="py-20 bg-[#FCFBF7]" id="nosso-legado">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story Visual Grid */}
            <div className="lg:col-span-5 order-2 lg:order-1" id="story-visuals">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="overflow-hidden border border-brand-border h-48 bg-stone-50">
                    <img 
                      src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=400&q=80" 
                      alt="Oficina de marcenaria antiga tradicional" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="bg-white border border-brand-border p-6 space-y-2">
                    <h4 className="font-serif italic text-2xl text-brand-brown font-normal">1984</h4>
                    <p className="font-sans text-[11px] uppercase tracking-wider text-brand-taupe leading-relaxed">
                      O ano de início da nossa herança de excelência clássica.
                    </p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-brand-brown text-white p-6 space-y-2">
                    <h4 className="font-serif italic text-2xl font-normal">CNC & Design</h4>
                    <p className="font-sans text-[11px] uppercase tracking-wider text-white/90 leading-relaxed">
                      Precisão computadorizada combinada com projeto 3D de alta definição.
                    </p>
                  </div>
                  <div className="overflow-hidden border border-brand-border h-48 bg-stone-50">
                    <img 
                      src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" 
                      alt="Desenhos industriais computadorizados" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Story Text Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6" id="story-narrative">
              <div className="space-y-3">
                <div className="flex items-center space-x-3.5 mb-1.5">
                  <Logo size="sm" showText={false} className="h-10 w-10 text-brand-green shrink-0 bg-brand-green/5 p-1.5 border border-brand-green/10" />
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.3em] text-brand-green-dark font-bold leading-none">Nossa História & Legado</h3>
                    <p className="text-[9px] uppercase tracking-wider text-brand-taupe font-sans font-bold mt-1">TRADIÇÃO FAMILIAR DESDE 1984</p>
                  </div>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-brand-brown-dark font-normal italic leading-tight">
                  Esculpida à Mão, <br />
                  <span className="text-brand-green not-italic font-medium">Planejada por Computador</span>
                </h2>
              </div>

              <div className="space-y-4 text-sm text-brand-brown-dark leading-relaxed font-sans">
                <p>
                  A <strong>Silvestre Marcenaria</strong> nasceu em 1984 da paixão de <strong>Silvestre</strong>, um artesão dedicado que acreditava que cada peça de madeira possuía uma história oculta que o marceneiro tinha o dever de revelar. Em sua oficina pequena, munido de plainas manuais e lixas finas, ele construiu uma reputação de solidez, compromisso e capricho absoluto.
                </p>
                
                <div className="bg-[#FBF9F4] border-l border-brand-brown p-5 my-4">
                  <p className="italic font-serif text-brand-brown-dark text-sm leading-relaxed">
                    "Madeira não é apenas matéria-prima. Ela é viva. Ela se expande, ela respira e precisa ser compreendida com respeito."
                  </p>
                  <p className="text-[10px] font-bold text-right text-brand-taupe mt-2.5 uppercase tracking-wider">— Silvestre, Fundador</p>
                </div>

                <p>
                  Com o tempo, seu filho cresceu no galpão, adormecendo ao perfume de serragem e aprendendo os segredos da madeira. Seguindo caminhos acadêmicos, formou-se em <strong>Engenharia de Automação e Design Digital</strong>. Quando assumiu o comando, seu objetivo não foi abandonar o legado clássico do pai, mas sim elevá-lo.
                </p>
                
                <p>
                  Ele modernizou a oficina com <strong>centros de usinagem computadorizados de controle numérico (CNC)</strong>, softwares alemães de projeto em 3D hiper-realistas e processos ecologicamente responsáveis, mantendo sempre o carinho do toque manual de acabamento herdado do pai.
                </p>
              </div>

              {/* Pillars (Artisanal, Technology, Sustainable) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 font-sans" id="story-pillars">
                <div className="flex items-start space-x-3">
                  <div className="bg-brand-green/10 border border-brand-green/20 p-2 text-brand-green-dark shrink-0">
                    <Hammer className="h-4 w-4 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-brand-green-dark uppercase tracking-wider">Toque Manual</h4>
                    <p className="text-[11px] text-brand-taupe mt-0.5">Lixamento e encaixes artesanais finais</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-brand-green/10 border border-brand-green/20 p-2 text-brand-green-dark shrink-0">
                    <Cpu className="h-4 w-4 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-brand-green-dark uppercase tracking-wider">Tecnologia CNC</h4>
                    <p className="text-[11px] text-brand-taupe mt-0.5">Corte computadorizado milimétrico</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-brand-green/10 border border-brand-green/20 p-2 text-brand-green-dark shrink-0">
                    <Compass className="h-4 w-4 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-brand-green-dark uppercase tracking-wider">Design Inteligente</h4>
                    <p className="text-[11px] text-brand-taupe mt-0.5">Modulados pensados para sua rotina</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS (FOTOS EM DESTAQUE) */}
      <section className="py-20 bg-brand-beige-dark/40 border-b border-brand-border" id="projetos-em-destaque">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center space-y-3 mb-12">
            <h3 className="text-xs uppercase tracking-[0.3em] text-brand-green-dark font-bold">Exclusividade em Detalhes</h3>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-brown-dark font-normal italic">
              Projetos em Destaque
            </h2>
            <p className="text-sm text-brand-taupe max-w-xl mx-auto font-sans">
              Algumas de nossas criações mais admiradas. Projetadas sob medida para combinar usabilidade moderna e beleza atemporal.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="featured-projects-grid">
            {featuredProjects.map((project) => (
              <div 
                key={project.id} 
                className="bg-white border border-brand-border flex flex-col group transition-all duration-300"
              >
                {/* Image Wrap */}
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 border-b border-brand-border">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-brand-green-dark text-white text-[9px] font-bold uppercase px-3 py-1 tracking-widest font-sans">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-serif text-lg text-brand-brown-dark font-medium italic group-hover:text-brand-brown transition-colors">
                      {project.title}
                    </h4>
                    <p className="font-sans text-xs text-brand-taupe leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Specs footer */}
                  <div className="border-t border-brand-border pt-4 flex items-center justify-between text-xs text-brand-taupe font-sans">
                    <div>
                      <span className="block font-bold text-[9px] uppercase tracking-wider text-brand-green">Madeira / MDF</span>
                      <span className="font-medium line-clamp-1 text-brand-brown-dark">{project.woodType || 'Padrão Premium'}</span>
                    </div>
                    {project.dimensions && (
                      <div className="text-right">
                        <span className="block font-bold text-[9px] uppercase tracking-wider text-brand-green">Dimensões</span>
                        <span className="font-medium text-brand-brown-dark">{project.dimensions}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Link */}
          <div className="text-center mt-12">
            <button
              onClick={() => setActiveTab('portfolio')}
              className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-brown-dark hover:text-brand-brown cursor-pointer group"
            >
              <span>Ver portfólio de projetos</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. CUSTOMER TESTIMONIALS SECTION */}
      <section className="py-20 bg-white border-b border-brand-border" id="depoimentos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center space-y-3 mb-16">
            <h3 className="text-xs uppercase tracking-[0.3em] text-brand-green-dark font-bold">Voz dos Clientes</h3>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-brown-dark font-normal italic">
              O Que Dizem Nossos Clientes
            </h2>
            <p className="text-sm text-brand-taupe max-w-xl mx-auto font-sans">
              A satisfação de ver um sonho de móvel transformado em realidade física é o nosso combustível diário.
            </p>
          </div>

          {/* Testimonials Bento/Card layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-list">
            {testimonials.map((t, index) => (
              <div 
                key={t.id} 
                className="bg-[#FCFBF7] border border-brand-border p-8 relative flex flex-col justify-between space-y-6"
              >
                {/* Decorative Quote mark */}
                <div className="absolute top-4 right-6 text-6xl font-serif text-brand-brown/10 pointer-events-none select-none">
                  “
                </div>

                {/* Rating */}
                <div className="flex space-x-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-brand-green fill-brand-green" />
                  ))}
                </div>

                {/* Text */}
                <p className="font-sans text-xs text-brand-brown-dark leading-relaxed relative z-10 italic">
                  "{t.text}"
                </p>

                {/* Client Profile */}
                <div className="border-t border-brand-border pt-4 flex items-center space-x-3 font-sans">
                  <div className="bg-brand-green text-white h-9 w-9 rounded-sm flex items-center justify-center font-serif font-bold text-xs shrink-0">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-brown-dark text-xs leading-tight">{t.name}</h5>
                    <p className="text-[10px] text-brand-taupe">{t.role}</p>
                    <span className="inline-block bg-brand-green/5 text-brand-green-dark border border-brand-green/10 text-[8px] font-bold uppercase px-2 py-0.5 mt-1">
                      {t.projectType}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. BUDGET REQUEST FORM WITH AUTOMATIC LEAD FILTERING */}
      <section className="py-20 bg-brand-beige-dark/25 border-t border-b border-brand-border scroll-mt-16" id="orcamento-inteligente">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white p-6 sm:p-10 md:p-12 border border-brand-border relative overflow-hidden">
            
            {/* Top thematic minimalist line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-green" />
 
            {/* Header */}
            <div className="text-center space-y-4 mb-8 flex flex-col items-center">
              <Logo size="sm" showText={false} className="h-10 w-10 text-brand-green shrink-0 bg-brand-green/5 p-1.5 border border-brand-green/10 mb-1" />
              <div className="inline-flex items-center space-x-2 bg-brand-green/10 border border-brand-green/20 px-3.5 py-1 text-brand-green-dark font-sans text-[10px] uppercase tracking-[0.2em] font-bold">
                <Compass className="h-3.5 w-3.5 text-brand-green" />
                <span>Simulador de Orçamento Exclusivo</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-brand-brown-dark font-normal italic">
                Solicitar Orçamento Inteligente
              </h2>
              <p className="text-xs text-brand-taupe max-w-md mx-auto font-sans leading-relaxed">
                Responda ao nosso breve questionário técnico. Nosso sistema avalia suas necessidades instantaneamente para direcioná-lo ao designer mais adequado para seu projeto.
              </p>
            </div>

            {/* Simulated submitted results */}
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6 font-sans"
                id="submitted-result-panel"
              >
                <div className="h-12 w-12 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-sm flex items-center justify-center mx-auto">
                  <CheckCircle className="h-5 w-5" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="font-serif italic text-2xl text-emerald-800 font-normal">Orçamento Recebido!</h3>
                  <p className="text-xs text-brand-taupe max-w-md mx-auto">
                    Obrigado, <strong>{formName}</strong>. Suas respostas foram analisadas com sucesso pelas nossas diretrizes de qualificação de projetos.
                  </p>
                </div>

                {/* Score Qualification card box */}
                <div className="bg-[#FCFBF7] border border-brand-border p-6 max-w-md mx-auto space-y-4 text-left">
                  <div className="flex items-center justify-between border-b border-brand-border pb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-taupe">Nível do Lead</span>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-widest border ${
                      calculatedScore && calculatedScore >= 70 
                        ? 'bg-amber-50 text-amber-800 border-amber-100' 
                        : calculatedScore && calculatedScore >= 45 
                          ? 'bg-blue-50 text-blue-800 border-blue-100' 
                          : 'bg-stone-50 text-stone-800 border-stone-100'
                    }`}>
                      {calculatedLabel}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-brand-brown-dark">
                    <p>📌 <strong>Projeto solicitado:</strong> {projectType}</p>
                    <p>💰 <strong>Faixa de investimento:</strong> {budgetRange}</p>
                    <p>🕒 <strong>Urgência indicada:</strong> {timeline}</p>
                  </div>

                  <div className="bg-emerald-50/50 border border-emerald-100 p-4 text-[11px] text-emerald-800 leading-relaxed">
                    {calculatedScore && calculatedScore >= 70 ? (
                      <strong>🔥 Prioridade Máxima:</strong>
                    ) : (
                      <strong>📅 Fila Padrão:</strong>
                    )}{' '}
                    {calculatedScore && calculatedScore >= 70 
                      ? 'Nossa equipe de consultoria premium foi notificada imediatamente. Entraremos em contato via WhatsApp nas próximas 2 horas úteis para agendar a medição técnica!' 
                      : 'Projeto qualificado com sucesso para nossa fila de projetos planejados. Um projetista entrará em contato via e-mail ou WhatsApp em até 24 horas para enviar o primeiro estudo visual!'}
                  </div>
                </div>

                <button
                  onClick={resetForm}
                  className="px-6 py-2.5 bg-brand-brown text-white font-bold text-xs uppercase tracking-wider hover:bg-brand-brown-dark transition-all cursor-pointer"
                >
                  Enviar Outro Orçamento
                </button>
              </motion.div>
            ) : (
              /* Questionnaire Form */
              <form onSubmit={handleFormSubmit} className="space-y-6 font-sans" id="budget-questionnaire-form">
                
                {/* 1. Personal Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">Seu Nome *</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 h-4 w-4 text-brand-taupe/65" />
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Ex: João da Silva"
                        className="w-full pl-10 pr-4 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">E-mail de Contato *</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-brand-taupe/65" />
                      <input
                        type="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="Ex: joao@gmail.com"
                        className="w-full pl-10 pr-4 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">WhatsApp / Telefone *</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-brand-taupe/65" />
                      <input
                        type="tel"
                        required
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="Ex: (11) 99999-9999"
                        className="w-full pl-10 pr-4 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Technical Questionnaire Selection Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Project Type */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">
                      Qual tipo de projeto planejado deseja realizar?
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all"
                    >
                      <option value="Cozinha Completa">Cozinha Completa sob Medida</option>
                      <option value="Dormitório / Closet">Dormitório de Casal ou Closet</option>
                      <option value="Banheiro">Gabinete / Nicho de Banheiro</option>
                      <option value="Escritório / Corporativo">Escritório Completo / Recepção</option>
                      <option value="Painel de Sala / Home">Painel de TV ou Home Theater</option>
                      <option value="Móveis Integrados (Casa Toda)">Casa / Apartamento Inteiro</option>
                      <option value="Peça Única Rústica">Mesa Resinada ou Peça Rústica Maciça</option>
                      <option value="Outros">Outras Peças de Alto Padrão</option>
                    </select>
                  </div>

                  {/* Budget Options */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">
                        Faixa estimada de investimento pretendido:
                      </label>
                      <DollarSign className="h-4 w-4 text-brand-green" />
                    </div>
                    <select
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full px-3.5 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all"
                    >
                      <option value="Até R$ 5.000">Até R$ 5.000 (Gabinete, mesas pequenas)</option>
                      <option value="R$ 5.000 - R$ 15.000">R$ 5.000 - R$ 15.000 (Painel ripado grande, quarto solteiro)</option>
                      <option value="R$ 15.000 - R$ 35.000">R$ 15.000 - R$ 35.000 (Cozinha planejada média, closet)</option>
                      <option value="R$ 35.000 - R$ 75.000">R$ 35.000 - R$ 75.000 (Apartamento parcial planejados)</option>
                      <option value="Acima de R$ 75.000">Acima de R$ 75.000 (Residência completa / Alto Luxo)</option>
                    </select>
                  </div>

                  {/* Timeline Options */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">
                        Urgência / Prazo desejado para instalação:
                      </label>
                      <Calendar className="h-4 w-4 text-brand-green" />
                    </div>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3.5 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all"
                    >
                      <option value="Imediato (Dentro de 1 mês)">Imediato (Reforma acabando ou em andamento)</option>
                      <option value="De 2 a 3 meses">De 2 a 3 meses (Mudança planejada ou chaves em breve)</option>
                      <option value="Sem pressa / Apenas orçando">Sem pressa (Apenas orçando / Planejamento futuro)</option>
                    </select>
                  </div>

                  {/* Level of project readiness */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">
                      Em qual estágio está seu planejamento?
                    </label>
                    <select
                      value={readiness}
                      onChange={(e) => setReadiness(e.target.value)}
                      className="w-full px-3.5 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all"
                    >
                      <option value="Tenho apenas ideias/rascunhos">Apenas ideias e rascunhos em mente (Preciso de projeto completo)</option>
                      <option value="Já tenho projeto arquitetônico pronto com medidas">Já tenho projeto de arquiteto completo com medidas prontas</option>
                      <option value="Preciso de ajuda com inspiração do zero">Não tenho ideias claras, preciso de consultoria de design do zero</option>
                    </select>
                  </div>

                </div>

                {/* 3. Text Area Project Description */}
                <div className="space-y-2 pt-2">
                  <label className="text-[10px] font-bold text-brand-green-dark uppercase tracking-widest block">
                    Descreva detalhes adicionais sobre o móvel ou ambiente (opcional):
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3.5 top-3.5 h-4 w-4 text-brand-taupe/65" />
                    <textarea
                      value={customDescription}
                      onChange={(e) => setCustomDescription(e.target.value)}
                      rows={3}
                      placeholder="Ex: Quero portas cinza grafite fosco, dobradiças amortecidas de gaveta e nicho para garrafas de vinho integrado..."
                      className="w-full pl-10 pr-4 py-3 bg-brand-beige border border-brand-border text-brand-brown-dark rounded-none text-sm focus:outline-none focus:border-brand-green focus:ring-0 transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-brand-green hover:bg-brand-green-dark text-white font-sans font-bold uppercase text-[10px] tracking-[0.25em] rounded-none transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2.5 shadow-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Enviar e Analisar Perfil de Projeto</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
