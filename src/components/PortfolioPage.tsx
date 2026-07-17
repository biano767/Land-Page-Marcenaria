import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Maximize2, 
  Tag, 
  X, 
  Calendar,
  Hammer,
  Sparkles
} from 'lucide-react';
import { Project } from '../types';
import Logo from './Logo';

interface PortfolioPageProps {
  projects: Project[];
}

export default function PortfolioPage({ projects }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['Todos', 'Cozinha', 'Dormitório', 'Banheiro', 'Corporativo', 'Peças Especiais'];

  // Filter projects according to category selected
  const filteredProjects = selectedCategory === 'Todos'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-[#FCFBF7] min-h-screen py-16 md:py-24 text-[#3E322D]" id="portfolio-page-root">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center space-y-3 mb-16 flex flex-col items-center">
          <Logo size="sm" showText={false} className="h-10 w-10 text-brand-green shrink-0 bg-brand-green/5 p-1.5 border border-brand-green/10 mb-1" />
          <div className="inline-flex items-center space-x-2 bg-brand-green/10 border border-brand-green/20 px-3.5 py-1.5 text-brand-green-dark font-sans text-[10px] uppercase tracking-[0.25em] font-bold">
            <Hammer className="h-3 w-3 text-brand-green" />
            <span>Nossa Galeria de Arte em Madeira</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-brand-brown-dark font-normal italic">
            Projetos Executados
          </h1>
          <p className="text-xs sm:text-sm text-brand-taupe max-w-xl mx-auto font-sans leading-relaxed">
            Navegue pela nossa seleção de móveis planejados de alto padrão. Cada peça foi modelada digitalmente e lapidada à mão na nossa oficina familiar em São Paulo.
          </p>
        </div>

        {/* Category Filters Carousel / Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 font-sans" id="category-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 bg-transparent text-xs font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer rounded-none ${
                selectedCategory === cat
                  ? 'bg-brand-green text-white border-brand-green'
                  : 'text-brand-taupe border-brand-border hover:border-brand-green hover:text-brand-green-dark'
              }`}
            >
              {cat === 'Todos' ? 'Ver Todos' : cat}
            </button>
          ))}
        </div>

        {/* Portfolio Bento Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 bg-[#FDFBF7] border border-brand-border max-w-md mx-auto font-sans mt-4 rounded-none"
              id="empty-portfolio-status"
            >
              <p className="text-xs font-bold text-brand-green uppercase tracking-wider">Nenhum projeto cadastrado nesta categoria.</p>
              <p className="text-xs text-brand-taupe mt-2">Acesse o Painel Administrativo para adicionar novas criações!</p>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" 
              id="portfolio-grid-layout"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="bg-white border border-brand-border overflow-hidden rounded-none flex flex-col justify-between group transition-all duration-300"
                >
                  
                  {/* Image Block */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-50 border-b border-brand-border">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Minimal overlay on hover */}
                    <div className="absolute inset-0 bg-[#3E322D]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="bg-white border border-brand-border p-3 text-brand-brown shadow-sm hover:bg-brand-green hover:text-white hover:border-brand-green transition-all cursor-pointer"
                        title="Ver Detalhes Ampliados"
                      >
                        <Maximize2 className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    {/* Tags on corners */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-brand-green-dark text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-none font-sans">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="bg-white border border-brand-border text-brand-brown-dark text-[9px] font-bold uppercase px-2.5 py-1 rounded-none tracking-wider font-sans flex items-center space-x-1">
                          <Sparkles className="h-2.5 w-2.5 text-amber-500 fill-amber-500" />
                          <span>Destaque</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Text & Metadata Container */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5 bg-white">
                    <div className="space-y-2">
                      <h3 className="font-serif text-lg text-brand-brown-dark font-normal italic leading-tight group-hover:text-brand-green-dark transition-colors">
                        {project.title}
                      </h3>
                      <p className="font-sans text-xs text-brand-taupe leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Wood species & size attributes */}
                    <div className="border-t border-brand-border pt-4 grid grid-cols-2 gap-2 text-[11px] font-sans text-brand-taupe">
                      <div>
                        <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-green-dark mb-0.5">Material Principal</span>
                        <span className="font-normal text-brand-brown-dark line-clamp-1">{project.woodType || 'MDF Ultra Premium'}</span>
                      </div>
                      {project.dimensions && (
                        <div className="text-right">
                          <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-green-dark mb-0.5">Dimensões</span>
                          <span className="font-normal text-brand-brown-dark">{project.dimensions}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Detail Trigger */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full py-2.5 bg-brand-beige border border-brand-border hover:bg-brand-green hover:text-white hover:border-brand-green text-brand-green text-xs font-bold uppercase tracking-widest rounded-none transition-all duration-300 cursor-pointer"
                    >
                      Ver Detalhes do Projeto
                    </button>
                  </div>

                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------------- PROJECT DETAILS MODAL DIALOG ---------------- */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="project-detail-modal">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-[#2D2320]/60 backdrop-blur-xs"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                className="relative bg-white rounded-none overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-brand-border z-10 font-sans text-[#3E322D]"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-4 top-4 z-20 bg-brand-green text-white hover:bg-brand-green-dark p-2 rounded-none transition-colors cursor-pointer"
                  title="Fechar"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Grid Design */}
                <div className="grid grid-cols-1 md:grid-cols-2">
                  
                  {/* Photo Left Block */}
                  <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[480px] bg-stone-50 border-r border-brand-border">
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex gap-1.5">
                      <span className="bg-brand-green-dark text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-none">
                        {selectedProject.category}
                      </span>
                      {selectedProject.featured && (
                        <span className="bg-white border border-brand-border text-brand-brown-dark text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-none flex items-center space-x-1">
                          <Sparkles className="h-2.5 w-2.5 text-amber-500 fill-amber-500" />
                          <span>Destaque</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Data Right Block */}
                  <div className="p-6 sm:p-10 flex flex-col justify-between space-y-6">
                    
                    {/* Header Details */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-brand-green-dark font-bold text-[9px] uppercase tracking-widest">
                        <Tag className="h-3.5 w-3.5 text-brand-green" />
                        <span>Móvel Planejado Premium</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-serif text-brand-brown-dark font-normal italic leading-tight">
                        {selectedProject.title}
                      </h2>
                      <div className="w-12 h-px bg-brand-green" />
                    </div>

                    {/* Descriptive content */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-taupe">Memorial Descritivo</h4>
                      <p className="text-xs text-brand-brown-dark leading-relaxed font-sans">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* Specs Box */}
                    <div className="bg-brand-beige p-5 rounded-none space-y-3 border border-brand-border font-sans">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-0.5">
                          <span className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest block">Acabamento / Madeira</span>
                          <span className="text-xs font-semibold text-brand-brown-dark">{selectedProject.woodType || 'MDF Ultra Hidrófugo'}</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest block">Área do Projeto</span>
                          <span className="text-xs font-semibold text-brand-brown-dark">{selectedProject.dimensions || 'Sob medida (Tamanho real)'}</span>
                        </div>
                      </div>
                      <div className="border-t border-brand-border pt-2.5 flex items-center justify-between text-[10px] text-brand-taupe font-medium">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3.5 w-3.5 text-brand-green-dark" />
                          <span>Adicionado em:</span>
                        </span>
                        <span>{new Date(selectedProject.createdAt).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>

                    {/* Contact Call-To-Action inside Modal */}
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        const tabBtn = document.getElementById('nav-tab-marcenaria');
                        if (tabBtn) {
                          tabBtn.click();
                          setTimeout(() => {
                            const form = document.getElementById('orcamento-inteligente');
                            if (form) {
                              form.scrollIntoView({ behavior: 'smooth' });
                            }
                          }, 150);
                        } else {
                          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                        }
                      }}
                      className="w-full py-3 bg-brand-green hover:bg-brand-green-dark text-white text-xs font-bold uppercase tracking-widest rounded-none transition-all duration-300 cursor-pointer"
                    >
                      Solicitar Projeto Semelhante
                    </button>

                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
