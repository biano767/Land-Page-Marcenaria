import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  X, 
  FolderKanban, 
  Inbox, 
  Lock, 
  ShieldCheck, 
  LogOut, 
  Star, 
  Sparkles, 
  Hammer,
  FileText,
  DollarSign,
  TrendingUp,
  Award,
  Database
} from 'lucide-react';
import { Project, Lead, Testimonial } from '../types';

interface AdminPanelProps {
  projects: Project[];
  leads: Lead[];
  testimonials: Testimonial[];
  onAddProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onUpdateLeadStatus: (id: string, status: Lead['status']) => void;
  onDeleteLead: (id: string) => void;
  onAddTestimonial: (testimonial: Omit<Testimonial, 'id'>) => void;
  onDeleteTestimonial: (id: string) => void;
  onClearAllData: () => void;
  onResetToDemoData: () => void;
}

const PRESET_IMAGES = [
  { label: 'Cozinha Provençal', url: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80' },
  { label: 'Quarto Modulado', url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80' },
  { label: 'Adega Clássica', url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80' },
  { label: 'Home Office', url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80' },
  { label: 'Gabinete Banheiro', url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80' },
  { label: 'Mesa Centro Rústica', url: 'https://images.unsplash.com/photo-1532372320978-9a4d6a388e4c?auto=format&fit=crop&w=800&q=80' },
];

export default function AdminPanel({
  projects,
  leads,
  testimonials,
  onAddProject,
  onEditProject,
  onDeleteProject,
  onUpdateLeadStatus,
  onDeleteLead,
  onAddTestimonial,
  onDeleteTestimonial,
  onClearAllData,
  onResetToDemoData
}: AdminPanelProps) {
  // Authentication states
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Active admin tab
  const [activeAdminTab, setActiveAdminTab] = useState<'portfolio' | 'leads' | 'testimonials' | 'settings'>('portfolio');

  // Form states for new/editing project
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState('');
  const [projectCategory, setProjectCategory] = useState<Project['category']>('Cozinha');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectImageUrl, setProjectImageUrl] = useState('');
  const [projectDimensions, setProjectDimensions] = useState('');
  const [projectWoodType, setProjectWoodType] = useState('');
  const [projectFeatured, setProjectFeatured] = useState(false);
  const [projectFormError, setProjectFormError] = useState('');

  // Form states for new testimonial
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('');
  const [tText, setTText] = useState('');
  const [tRating, setTRating] = useState(5);
  const [tProjectType, setTProjectType] = useState('');
  const [testimonialFormError, setTestimonialFormError] = useState('');

  // Inline deletion confirmation IDs
  const [deleteConfirmProjectId, setDeleteConfirmProjectId] = useState<string | null>(null);
  const [deleteConfirmLeadId, setDeleteConfirmLeadId] = useState<string | null>(null);
  const [deleteConfirmTestimonialId, setDeleteConfirmTestimonialId] = useState<string | null>(null);

  // General settings tab confirmations
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [confirmRestoreDemo, setConfirmRestoreDemo] = useState(false);
  const [settingsStatusMessage, setSettingsStatusMessage] = useState('');

  // Password submission
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput.toLowerCase() === 'silvestre') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Código PIN inválido. Use "1234" ou "silvestre" para testar!');
    }
  };

  const bypassLogin = () => {
    setIsAuthenticated(true);
    setLoginError('');
  };

  // Portfolio Form submission
  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProjectFormError('');
    if (!projectTitle || !projectDescription || !projectImageUrl) {
      setProjectFormError('Por favor, preencha o Título, Descrição e Imagem!');
      return;
    }

    if (editingId) {
      // Editing Mode
      onEditProject({
        id: editingId,
        title: projectTitle,
        category: projectCategory,
        description: projectDescription,
        imageUrl: projectImageUrl,
        dimensions: projectDimensions,
        woodType: projectWoodType,
        featured: projectFeatured,
        createdAt: new Date().toISOString(),
      });
      setEditingId(null);
    } else {
      // Create Mode
      onAddProject({
        title: projectTitle,
        category: projectCategory,
        description: projectDescription,
        imageUrl: projectImageUrl,
        dimensions: projectDimensions,
        woodType: projectWoodType,
        featured: projectFeatured,
      });
    }

    // Reset fields
    resetProjectForm();
  };

  const startEditProject = (p: Project) => {
    setProjectFormError('');
    setEditingId(p.id);
    setProjectTitle(p.title);
    setProjectCategory(p.category);
    setProjectDescription(p.description);
    setProjectImageUrl(p.imageUrl);
    setProjectDimensions(p.dimensions || '');
    setProjectWoodType(p.woodType || '');
    setProjectFeatured(p.featured);
  };

  const resetProjectForm = () => {
    setEditingId(null);
    setProjectTitle('');
    setProjectCategory('Cozinha');
    setProjectDescription('');
    setProjectImageUrl('');
    setProjectDimensions('');
    setProjectWoodType('');
    setProjectFeatured(false);
    setProjectFormError('');
  };

  // Testimonial Form submission
  const handleTestimonialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTestimonialFormError('');
    if (!tName || !tText || !tRole || !tProjectType) {
      setTestimonialFormError('Por favor, preencha todos os campos do depoimento!');
      return;
    }

    onAddTestimonial({
      name: tName,
      role: tRole,
      text: tText,
      rating: tRating,
      projectType: tProjectType
    });

    // Reset Testimonial Form
    setTName('');
    setTRole('');
    setTText('');
    setTRating(5);
    setTProjectType('');
    setTestimonialFormError('');
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-[#FCFBF7] min-h-screen py-24 flex items-center justify-center font-sans text-brand-brown-dark" id="admin-lockscreen">
        <div className="max-w-md w-full mx-4 bg-white p-10 border border-brand-border rounded-none text-center space-y-6">
          <div className="bg-brand-beige border border-brand-border h-14 w-14 flex items-center justify-center mx-auto text-brand-brown">
            <Lock className="h-6 w-6" />
          </div>
          
          <div className="space-y-1.5">
            <h2 className="text-xl font-serif italic text-brand-brown-dark font-normal">Painel do Administrador</h2>
            <p className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe">Digite o código de acesso para gerenciar a marcenaria</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <input
              type="password"
              placeholder="Código PIN (Ex: 1234)"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              className="w-full px-4 py-3 bg-brand-beige border border-brand-border text-center font-bold tracking-widest text-base focus:outline-none focus:border-brand-brown rounded-none"
              required
            />
            {loginError && (
              <p className="text-xs text-red-700 font-semibold">{loginError}</p>
            )}
            
            <button
              type="submit"
              className="w-full py-3.5 bg-brand-brown hover:bg-brand-brown-dark text-[#FCFBF7] font-bold text-xs uppercase tracking-widest rounded-none transition-all cursor-pointer"
            >
              Autenticar Painel
            </button>
          </form>

          <div className="border-t border-brand-border pt-6 space-y-2">
            <p className="text-[10px] text-brand-taupe uppercase tracking-wider">Demonstração: utilize o código padrão ou atalho abaixo:</p>
            <div className="flex gap-2 justify-center">
              <span className="bg-brand-beige text-brand-brown text-[10px] font-bold px-3 py-1 border border-brand-border">Senha: 1234</span>
            </div>
            <button
              onClick={bypassLogin}
              className="mt-3 text-xs font-bold text-brand-brown hover:underline cursor-pointer flex items-center justify-center mx-auto space-x-1.5"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="uppercase tracking-wider text-[10px]">Entrar como Administrador de Testes</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FCFBF7] min-h-screen py-16 font-sans text-brand-brown-dark" id="admin-dashboard-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Top Header */}
        <div className="bg-white border border-brand-border p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10" id="dashboard-header">
          <div className="flex items-center space-x-4">
            <div className="bg-brand-beige border border-brand-border p-3.5 text-brand-brown shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-serif text-2xl text-brand-brown-dark italic font-normal">Painel de Administração</h1>
              <p className="text-[10px] uppercase font-bold tracking-wider text-brand-taupe mt-1">Sessão Autenticada • Edição do portfólio, depoimentos e leads em tempo real</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-brand-brown-dark">Silvestre Marcenaria</p>
              <p className="text-[9px] text-brand-brown font-bold uppercase tracking-widest">PROPRIETÁRIO</p>
            </div>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 bg-white hover:bg-stone-50 text-brand-brown border border-brand-border transition-all cursor-pointer flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest"
              title="Sair do Painel"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sair</span>
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-10" id="admin-tabs-nav">
          <button
            onClick={() => setActiveAdminTab('portfolio')}
            className={`px-5 py-3 rounded-none text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer border ${
              activeAdminTab === 'portfolio'
                ? 'bg-brand-brown text-white border-brand-brown'
                : 'bg-white text-brand-taupe border-brand-border hover:border-brand-brown hover:text-brand-brown-dark'
            }`}
          >
            <FolderKanban className="h-3.5 w-3.5" />
            <span>Gerenciar Portfólio ({projects.length})</span>
          </button>
          
          <button
            onClick={() => setActiveAdminTab('leads')}
            className={`px-5 py-3 rounded-none text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer border relative ${
              activeAdminTab === 'leads'
                ? 'bg-brand-brown text-white border-brand-brown'
                : 'bg-white text-brand-taupe border-brand-border hover:border-brand-brown hover:text-brand-brown-dark'
            }`}
          >
            <Inbox className="h-3.5 w-3.5" />
            <span>Leads CRM ({leads.length})</span>
            {leads.filter(l => l.status === 'Pendente').length > 0 && (
              <span className="absolute -top-1.5 -right-1 bg-amber-600 text-white text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                {leads.filter(l => l.status === 'Pendente').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveAdminTab('testimonials')}
            className={`px-5 py-3 rounded-none text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer border ${
              activeAdminTab === 'testimonials'
                ? 'bg-brand-brown text-white border-brand-brown'
                : 'bg-white text-brand-taupe border-brand-border hover:border-brand-brown hover:text-brand-brown-dark'
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            <span>Depoimentos ({testimonials.length})</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('settings')}
            className={`px-5 py-3 rounded-none text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer border ${
              activeAdminTab === 'settings'
                ? 'bg-brand-brown text-white border-brand-brown'
                : 'bg-white text-brand-taupe border-brand-border hover:border-brand-brown hover:text-brand-brown-dark'
            }`}
          >
            <Hammer className="h-3.5 w-3.5" />
            <span>Configurações / Banco</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div id="admin-tab-content-panel">
          
          {/* ======================= TAB 1: PORTFOLIO MANAGEMENT ======================= */}
          {activeAdminTab === 'portfolio' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Form to Add/Edit Project */}
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 border border-brand-border space-y-6">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-brand-brown-dark flex items-center space-x-2">
                    <Plus className="h-4 w-4 text-brand-brown" />
                    <span>{editingId ? 'Editar Projeto' : 'Cadastrar Novo Projeto'}</span>
                  </h2>
                  <p className="text-[10px] text-brand-taupe font-medium mt-1">Preencha os campos abaixo para atualizar o catálogo.</p>
                </div>

                <form onSubmit={handleProjectSubmit} className="space-y-4 text-[10px] font-bold uppercase tracking-wider text-brand-brown">
                  <div className="space-y-1.5">
                    <label>Título do Projeto *</label>
                    <input
                      type="text"
                      required
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      placeholder="Ex: Cozinha Planejada Rovere"
                      className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label>Categoria *</label>
                      <select
                        value={projectCategory}
                        onChange={(e) => setProjectCategory(e.target.value as Project['category'])}
                        className="w-full px-3 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                      >
                        <option value="Cozinha">Cozinha</option>
                        <option value="Dormitório">Dormitório</option>
                        <option value="Banheiro">Banheiro</option>
                        <option value="Corporativo">Corporativo</option>
                        <option value="Peças Especiais">Peças Especiais</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label>Material / Acabamento</label>
                      <input
                        type="text"
                        value={projectWoodType}
                        onChange={(e) => setProjectWoodType(e.target.value)}
                        placeholder="Ex: MDF Premium Rovere"
                        className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label>Dimensões</label>
                      <input
                        type="text"
                        value={projectDimensions}
                        onChange={(e) => setProjectDimensions(e.target.value)}
                        placeholder="Ex: 3.20m x 2.40m"
                        className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                      />
                    </div>

                    <div className="flex items-center space-x-2 pt-5">
                      <input
                        type="checkbox"
                        id="pFeatured"
                        checked={projectFeatured}
                        onChange={(e) => setProjectFeatured(e.target.checked)}
                        className="h-4 w-4 text-brand-brown border-brand-border rounded-none focus:ring-0"
                      />
                      <label htmlFor="pFeatured" className="text-[10px] font-bold cursor-pointer text-brand-brown-dark">
                        Destaque da LP
                      </label>
                    </div>
                  </div>

                  {/* Image URL Input with preset templates */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label>Link da Foto *</label>
                      <span className="text-[8px] text-brand-brown lowercase font-bold tracking-normal">Ou escolha uma imagem sugerida:</span>
                    </div>
                    <input
                      type="url"
                      required
                      value={projectImageUrl}
                      onChange={(e) => setProjectImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                    />

                    {/* Quick injection buttons */}
                    <div className="grid grid-cols-3 gap-1 pt-1">
                      {PRESET_IMAGES.map((preset, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setProjectImageUrl(preset.url)}
                          className="px-2 py-1.5 text-[8px] bg-brand-beige text-brand-brown-dark hover:bg-brand-brown hover:text-white border border-brand-border rounded-none cursor-pointer truncate font-normal tracking-tight normal-case"
                          title={preset.label}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label>Memorial Descritivo / Detalhes *</label>
                    <textarea
                      required
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      rows={4}
                      placeholder="Descreva as soluções técnicas e acabamento planejado..."
                      className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown resize-none"
                    />
                  </div>

                  {/* Action buttons */}
                  {projectFormError && (
                    <p className="text-red-700 font-semibold text-xs py-1 leading-normal" id="project-form-error">{projectFormError}</p>
                  )}
                  <div className="flex space-x-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-brand-brown hover:bg-brand-brown-dark text-white font-sans text-xs font-bold uppercase tracking-widest rounded-none cursor-pointer text-center"
                    >
                      {editingId ? 'Salvar Alterações' : 'Salvar Projeto'}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={resetProjectForm}
                        className="px-4 py-3 bg-brand-beige hover:bg-stone-100 border border-brand-border text-brand-brown font-sans text-xs font-bold uppercase rounded-none cursor-pointer"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>

                </form>
              </div>

              {/* Right Column: Existing Project Items List */}
              <div className="lg:col-span-7 bg-white p-6 sm:p-8 border border-brand-border space-y-6">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-brand-brown-dark">Catálogo Ativo ({projects.length})</h2>
                  <p className="text-[10px] text-brand-taupe font-medium mt-1">Lista completa de projetos cadastrados no banco de dados local.</p>
                </div>

                <div className="space-y-4 max-h-[640px] overflow-y-auto pr-1" id="admin-projects-list-scroll">
                  {projects.map((p) => (
                    <div 
                      key={p.id} 
                      className="p-4 bg-[#FCFBF7] border border-brand-border transition-all hover:border-brand-brown"
                    >
                      {deleteConfirmProjectId === p.id ? (
                        <div className="py-4 px-2 text-center space-y-3 font-sans">
                          <p className="text-xs font-bold text-red-800 uppercase tracking-wider">Deseja realmente remover "{p.title}"?</p>
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => {
                                onDeleteProject(p.id);
                                setDeleteConfirmProjectId(null);
                              }}
                              className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                            >
                              Confirmar Exclusão
                            </button>
                            <button
                              onClick={() => setDeleteConfirmProjectId(null)}
                              className="px-3.5 py-1.5 bg-white border border-brand-border text-brand-brown hover:bg-stone-50 text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start gap-4">
                          {/* Image Preview */}
                          <div className="h-20 w-20 bg-stone-50 border border-brand-border shrink-0">
                            <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                          </div>

                          {/* Info and Actions */}
                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-serif italic text-base text-brand-brown-dark font-normal leading-tight truncate" title={p.title}>{p.title}</h3>
                                <div className="flex flex-wrap gap-1.5 mt-1.5">
                                  <span className="bg-brand-brown text-white text-[8px] font-bold px-2 py-0.5 uppercase tracking-wider">
                                    {p.category}
                                  </span>
                                  {p.featured && (
                                    <span className="bg-white text-amber-800 border border-amber-200 text-[8px] font-bold px-2 py-0.5 uppercase flex items-center gap-0.5">
                                      <Sparkles className="h-2 w-2 fill-amber-600 text-amber-600" />
                                      <span>Destaque</span>
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Quick Admin Actions */}
                              <div className="flex space-x-1 shrink-0">
                                <button
                                  onClick={() => startEditProject(p)}
                                  className="p-2 bg-white hover:bg-brand-brown hover:text-white text-brand-brown border border-brand-border transition-colors cursor-pointer"
                                  title="Editar"
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmProjectId(p.id)}
                                  className="p-2 bg-white hover:bg-red-600 hover:text-white hover:border-red-600 text-red-600 border border-brand-border transition-colors cursor-pointer"
                                  title="Remover"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>

                            <p className="text-xs text-brand-taupe font-sans line-clamp-2 leading-relaxed">
                              {p.description}
                            </p>
                            
                            <div className="flex flex-wrap gap-3 text-[10px] text-brand-brown font-mono pt-1">
                              {p.woodType && <span><strong>Material:</strong> {p.woodType}</span>}
                              {p.dimensions && <span><strong>Medidas:</strong> {p.dimensions}</span>}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ======================= TAB 2: LEADS CRM INBOX ======================= */}
          {activeAdminTab === 'leads' && (
            <div className="bg-white p-6 sm:p-8 border border-brand-border space-y-6">
              <div className="flex justify-between items-center border-b border-brand-border pb-4">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-brand-brown-dark flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-brand-brown" />
                    <span>Pedidos de Orçamentos & Triagem Inteligente</span>
                  </h2>
                  <p className="text-[10px] text-brand-taupe font-medium mt-1">Nível de interesse calculado automaticamente conforme respostas do questionário técnico.</p>
                </div>

                <div className="bg-brand-beige border border-brand-border px-4 py-2 text-center">
                  <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-brown">Total Captado</span>
                  <span className="text-sm font-serif italic text-brand-brown-dark font-semibold">{leads.length} Contatos</span>
                </div>
              </div>

              {leads.length === 0 ? (
                <div className="text-center py-16 text-brand-taupe font-sans">
                  <Inbox className="h-10 w-10 mx-auto text-brand-border mb-3" />
                  <p className="text-xs font-bold uppercase tracking-widest">Nenhum pedido de orçamento recebido por enquanto.</p>
                  <p className="text-xs text-brand-taupe mt-1">Simule o envio de formulário na Landing Page para preencher esta aba!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6" id="admin-leads-list">
                  {leads.map((lead) => (
                    <div 
                      key={lead.id}
                      className="p-5 sm:p-6 bg-[#FCFBF7] border border-brand-border flex flex-col md:flex-row gap-6 justify-between items-start"
                    >
                      {/* Left: Contact info, qualification indicator */}
                      <div className="space-y-4 flex-1 min-w-0 font-sans">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-serif italic text-lg text-brand-brown-dark font-normal">{lead.name}</h3>
                          
                          {/* Score quality badge */}
                          <span className={`text-[9px] font-bold px-2.5 py-1 border rounded-none uppercase tracking-widest ${
                            lead.score >= 70 
                              ? 'bg-amber-50 text-amber-800 border-amber-200' 
                              : lead.score >= 45 
                                ? 'bg-blue-50 text-blue-800 border-blue-200' 
                                : 'bg-stone-50 text-stone-800 border-stone-200'
                          }`}>
                            🎯 {lead.scoreLabel} (Score: {lead.score})
                          </span>

                          {/* Lead status dropdown style */}
                          <span className={`text-[8px] font-bold uppercase tracking-widest px-2.5 py-1 text-white rounded-none ${
                            lead.status === 'Pendente' ? 'bg-amber-600' :
                            lead.status === 'Em Contato' ? 'bg-blue-600' :
                            lead.status === 'Fechado' ? 'bg-emerald-700' : 'bg-stone-500'
                          }`}>
                            {lead.status}
                          </span>
                        </div>

                        {/* Customer answers overview */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-2 gap-x-4 text-xs font-normal text-brand-brown-dark bg-white p-4 border border-brand-border">
                          <p>📂 <strong>Projeto:</strong> {lead.projectType}</p>
                          <p>💰 <strong>Orçamento:</strong> {lead.budgetRange}</p>
                          <p>🕒 <strong>Urgência:</strong> {lead.timeline}</p>
                        </div>

                        {lead.customDescription && (
                          <div className="space-y-1">
                            <p className="text-[9px] font-bold uppercase text-brand-brown tracking-wider">Especificações adicionais:</p>
                            <p className="text-xs text-brand-taupe leading-relaxed bg-white px-3.5 py-3 border border-brand-border italic">
                              "{lead.customDescription}"
                            </p>
                          </div>
                        )}

                        {/* Contact details row */}
                        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-brand-taupe font-medium border-t border-brand-border/60 pt-3">
                          <span>📧 <strong>E-mail:</strong> {lead.email}</span>
                          <span>💬 <strong>WhatsApp:</strong> <a href={`https://wa.me/55${lead.phone.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer" className="text-brand-brown hover:underline font-bold">{lead.phone}</a></span>
                          <span>📅 <strong>Data:</strong> {new Date(lead.createdAt).toLocaleString('pt-BR')}</span>
                        </div>
                      </div>

                      {/* Right: Lead workflow state updates */}
                      <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 w-full md:w-auto md:border-l md:border-brand-border md:pl-6 pt-4 md:pt-0">
                        <span className="text-[9px] font-bold uppercase text-brand-brown tracking-wider block md:text-right">Estágio de Vendas</span>
                        
                        <div className="flex flex-wrap gap-1 md:justify-end">
                          <button
                            onClick={() => onUpdateLeadStatus(lead.id, 'Em Contato')}
                            className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer rounded-none border ${
                              lead.status === 'Em Contato'
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-blue-600 border-blue-200 hover:bg-blue-50'
                            }`}
                          >
                            📞 Atender
                          </button>
                          
                          <button
                            onClick={() => onUpdateLeadStatus(lead.id, 'Fechado')}
                            className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer rounded-none border ${
                              lead.status === 'Fechado'
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
                            }`}
                          >
                            🤝 Fechar
                          </button>
                          
                          <button
                            onClick={() => onUpdateLeadStatus(lead.id, 'Arquivado')}
                            className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider transition-all cursor-pointer rounded-none border ${
                              lead.status === 'Arquivado'
                                ? 'bg-stone-500 text-white border-stone-500'
                                : 'bg-white text-stone-500 border-stone-200 hover:bg-stone-100'
                            }`}
                          >
                            📁 Arquivar
                          </button>
                        </div>

                        {deleteConfirmLeadId === lead.id ? (
                          <div className="bg-red-50/70 border border-red-200 p-3 text-center space-y-2 mt-2 font-sans w-full md:w-56">
                            <p className="text-[10px] font-bold text-red-800 uppercase tracking-wider">Confirmar exclusão?</p>
                            <div className="flex gap-1.5 justify-center">
                              <button
                                onClick={() => {
                                  onDeleteLead(lead.id);
                                  setDeleteConfirmLeadId(null);
                                }}
                                className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                              >
                                Sim
                              </button>
                              <button
                                onClick={() => setDeleteConfirmLeadId(null)}
                                className="px-2 py-1 bg-white border border-brand-border text-brand-brown hover:bg-stone-50 text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                              >
                                Não
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirmLeadId(lead.id)}
                            className="px-3 py-1.5 bg-white hover:bg-red-600 hover:text-white hover:border-red-600 text-red-600 border border-brand-border transition-all text-[9px] font-bold uppercase tracking-wider cursor-pointer md:self-end mt-1 flex items-center justify-center gap-1 w-full sm:w-auto rounded-none"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Excluir Lead</span>
                          </button>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ======================= TAB 3: TESTIMONIALS MANAGER ======================= */}
          {activeAdminTab === 'testimonials' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Form */}
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 border border-brand-border space-y-6">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-brand-brown-dark flex items-center gap-2">
                    <Award className="h-4 w-4 text-brand-brown" />
                    <span>Adicionar Depoimento</span>
                  </h2>
                  <p className="text-[10px] text-brand-taupe font-medium mt-1">Insira o feedback dos clientes que validam o legado da oficina.</p>
                </div>

                <form onSubmit={handleTestimonialSubmit} className="space-y-4 text-[10px] font-bold uppercase tracking-wider text-brand-brown">
                  <div className="space-y-1.5">
                    <label>Nome do Cliente *</label>
                    <input
                      type="text"
                      required
                      value={tName}
                      onChange={(e) => setTName(e.target.value)}
                      placeholder="Ex: Roberto Camargo"
                      className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label>Cargo / Profissão *</label>
                      <input
                        type="text"
                        required
                        value={tRole}
                        onChange={(e) => setTRole(e.target.value)}
                        placeholder="Ex: Arquiteto de Interiores"
                        className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label>Ambiente Planejado *</label>
                      <input
                        type="text"
                        required
                        value={tProjectType}
                        onChange={(e) => setTProjectType(e.target.value)}
                        placeholder="Ex: Cozinha Integrada"
                        className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label>Nota / Estrelas</label>
                    <select
                      value={tRating}
                      onChange={(e) => setTRating(parseInt(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ 5 Estrelas</option>
                      <option value={4}>⭐⭐⭐⭐ 4 Estrelas</option>
                      <option value={3}>⭐⭐⭐ 3 Estrelas</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label>Depoimento Real *</label>
                    <textarea
                      required
                      value={tText}
                      onChange={(e) => setTText(e.target.value)}
                      rows={4}
                      placeholder="Escreva a avaliação sobre o acabamento, pontualidade e atendimento..."
                      className="w-full px-3.5 py-2.5 bg-brand-beige border border-brand-border text-brand-brown-dark font-normal text-xs rounded-none focus:outline-none focus:border-brand-brown resize-none"
                    />
                  </div>

                  {testimonialFormError && (
                    <p className="text-red-700 font-semibold text-xs py-1 leading-normal" id="testimonial-form-error">{testimonialFormError}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-brown hover:bg-brand-brown-dark text-white font-sans text-xs font-bold uppercase tracking-widest rounded-none cursor-pointer"
                  >
                    Salvar Depoimento
                  </button>
                </form>
              </div>

              {/* Right List */}
              <div className="lg:col-span-7 bg-white p-6 sm:p-8 border border-brand-border space-y-6">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-brand-brown-dark">Depoimentos Ativos ({testimonials.length})</h2>
                  <p className="text-[10px] text-brand-taupe font-medium mt-1">Lista completa de depoimentos publicados na página inicial.</p>
                </div>

                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                  {testimonials.map((t) => (
                    <div 
                      key={t.id} 
                      className="p-4 bg-[#FCFBF7] border border-brand-border space-y-3 relative"
                    >
                      {deleteConfirmTestimonialId === t.id ? (
                        <div className="py-2 text-center space-y-2.5 font-sans">
                          <p className="text-xs font-bold text-red-800 uppercase tracking-wider">Confirmar exclusão de "{t.name}"?</p>
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => {
                                onDeleteTestimonial(t.id);
                                setDeleteConfirmTestimonialId(null);
                              }}
                              className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                            >
                              Confirmar Exclusão
                            </button>
                            <button
                              onClick={() => setDeleteConfirmTestimonialId(null)}
                              className="px-3 py-1 bg-white border border-brand-border text-brand-brown hover:bg-stone-50 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-serif italic text-base text-brand-brown-dark font-normal">{t.name}</h4>
                            <p className="text-[10px] text-brand-taupe mt-0.5">{t.role} • <span className="text-brand-brown font-bold uppercase tracking-widest text-[9px]">{t.projectType}</span></p>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-0.5">
                              {[...Array(t.rating)].map((_, i) => (
                                <Star key={i} className="h-3 w-3 text-amber-500 fill-amber-500" />
                              ))}
                            </div>
                            <button
                              onClick={() => setDeleteConfirmTestimonialId(t.id)}
                              className="p-1.5 bg-white hover:bg-red-600 hover:text-white hover:border-red-600 text-red-600 border border-brand-border transition-colors cursor-pointer"
                              title="Remover Depoimento"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      )}

                      <p className="text-xs font-sans text-brand-taupe leading-relaxed italic bg-white p-3 border border-brand-border">
                        "{t.text}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ======================= TAB 4: SYSTEM & DATABASE SETTINGS ======================= */}
          {activeAdminTab === 'settings' && (
            <div className="bg-white p-6 sm:p-8 border border-brand-border space-y-8" id="admin-database-settings-tab">
              <div className="border-b border-brand-border pb-4">
                <h2 className="text-xs font-bold uppercase tracking-widest text-brand-brown-dark flex items-center gap-2">
                  <Database className="h-4 w-4 text-brand-green" />
                  <span>Configurações Gerais e Gerenciamento do Banco de Dados</span>
                </h2>
                <p className="text-[10px] text-brand-taupe font-medium mt-1">
                  Gerencie o estado da Landing Page para produção ou demonstração. Estas ações atualizam instantaneamente o cache local.
                </p>
              </div>

              {settingsStatusMessage && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-medium font-sans">
                  {settingsStatusMessage}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                
                {/* Clean State Block */}
                <div className="border border-brand-border p-6 space-y-4 bg-[#FCFBF7]">
                  <div className="space-y-1">
                    <h3 className="font-serif italic text-lg text-brand-brown-dark font-normal">Começar LP do Zero</h3>
                    <p className="text-[10px] text-brand-taupe uppercase font-bold tracking-wider">Modo Produção / Limpeza Geral</p>
                  </div>
                  <p className="text-xs text-brand-taupe leading-relaxed">
                    Remove todos os dados de exemplo, depoimentos falsos e simulações do banco. Recomendado quando a landing page for finalizada para que você possa começar a cadastrar seus projetos reais do zero.
                  </p>

                  {confirmClearAll ? (
                    <div className="bg-red-50 border border-red-100 p-4 space-y-3">
                      <p className="text-[10px] font-bold text-red-800 uppercase tracking-widest">
                        ATENÇÃO: Deseja realmente esvaziar todo o banco local? Esta ação não pode ser desfeita!
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            onClearAllData();
                            setConfirmClearAll(false);
                            setSettingsStatusMessage('Sucesso! O banco de dados local foi totalmente limpo. Agora você pode navegar pela página limpa e cadastrar seus próprios conteúdos.');
                            setTimeout(() => setSettingsStatusMessage(''), 8000);
                          }}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                        >
                          Sim, Limpar Tudo
                        </button>
                        <button
                          onClick={() => setConfirmClearAll(false)}
                          className="px-4 py-2 bg-white border border-brand-border text-brand-brown hover:bg-stone-50 text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmClearAll(true)}
                      className="w-full sm:w-auto px-5 py-3 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                    >
                      Limpar Todo o Conteúdo de Exemplo
                    </button>
                  )}
                </div>

                {/* Seed State Block */}
                <div className="border border-brand-border p-6 space-y-4 bg-[#FCFBF7]">
                  <div className="space-y-1">
                    <h3 className="font-serif italic text-lg text-brand-brown-dark font-normal">Restaurar Dados de Teste</h3>
                    <p className="text-[10px] text-brand-taupe uppercase font-bold tracking-wider">Modo Demonstração / Seeding</p>
                  </div>
                  <p className="text-xs text-brand-taupe leading-relaxed">
                    Recarrega instantaneamente todos os projetos planejados refinados (cozinhas, closets, salas), leads simulados de alto valor e depoimentos originais estruturados que preparamos para o design da página.
                  </p>

                  {confirmRestoreDemo ? (
                    <div className="bg-amber-50 border border-amber-100 p-4 space-y-3">
                      <p className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">
                        Confirmar restauração dos dados originais de demonstração? Seus novos registros serão mesclados ou substituídos.
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            onResetToDemoData();
                            setConfirmRestoreDemo(false);
                            setSettingsStatusMessage('Sucesso! Os dados estruturados de demonstração foram restaurados no banco de dados local.');
                            setTimeout(() => setSettingsStatusMessage(''), 8000);
                          }}
                          className="px-4 py-2 bg-brand-brown hover:bg-brand-brown-dark text-white text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                        >
                          Sim, Restaurar
                        </button>
                        <button
                          onClick={() => setConfirmRestoreDemo(false)}
                          className="px-4 py-2 bg-white border border-brand-border text-brand-brown hover:bg-stone-50 text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmRestoreDemo(true)}
                      className="w-full sm:w-auto px-5 py-3 bg-brand-brown hover:bg-brand-brown-dark text-[#FCFBF7] text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                    >
                      Restaurar Conteúdos de Demonstração
                    </button>
                  )}
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
