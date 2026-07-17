import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MarcenariaPage from './components/MarcenariaPage';
import PortfolioPage from './components/PortfolioPage';
import AdminPanel from './components/AdminPanel';
import { Project, Lead, Testimonial } from './types';
import { initialProjects, initialLeads, initialTestimonials } from './data/initialData';

export default function App() {
  const [activeTab, setActiveTab] = useState<'marcenaria' | 'portfolio' | 'admin'>('marcenaria');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  // Core persisted states
  const [projects, setProjects] = useState<Project[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  // 1. Load data from localStorage or default to pre-seeded mock datasets
  useEffect(() => {
    const savedProjects = localStorage.getItem('silvestre_projects');
    const savedLeads = localStorage.getItem('silvestre_leads');
    const savedTestimonials = localStorage.getItem('silvestre_testimonials');
    const savedAdminLogin = localStorage.getItem('silvestre_admin_logged');

    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      setProjects(initialProjects);
      localStorage.setItem('silvestre_projects', JSON.stringify(initialProjects));
    }

    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    } else {
      setLeads(initialLeads);
      localStorage.setItem('silvestre_leads', JSON.stringify(initialLeads));
    }

    if (savedTestimonials) {
      setTestimonials(JSON.parse(savedTestimonials));
    } else {
      setTestimonials(initialTestimonials);
      localStorage.setItem('silvestre_testimonials', JSON.stringify(initialTestimonials));
    }

    if (savedAdminLogin === 'true') {
      setIsAdminLoggedIn(true);
    }
  }, []);

  // Sync projects to localStorage on change
  const saveProjects = (updated: Project[]) => {
    setProjects(updated);
    localStorage.setItem('silvestre_projects', JSON.stringify(updated));
  };

  // Sync leads to localStorage on change
  const saveLeads = (updated: Lead[]) => {
    setLeads(updated);
    localStorage.setItem('silvestre_leads', JSON.stringify(updated));
  };

  // Sync testimonials to localStorage on change
  const saveTestimonials = (updated: Testimonial[]) => {
    setTestimonials(updated);
    localStorage.setItem('silvestre_testimonials', JSON.stringify(updated));
  };

  // 2. PROJECT OPERATIONS
  const handleAddProject = (newProjectData: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...newProjectData,
      id: `p-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newProject, ...projects];
    saveProjects(updated);
  };

  const handleEditProject = (editedProject: Project) => {
    const updated = projects.map(p => p.id === editedProject.id ? editedProject : p);
    saveProjects(updated);
  };

  const handleDeleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id);
    saveProjects(updated);
  };

  // 3. LEAD OPERATIONS & DYNAMIC FILTERS
  const handleAddLead = (newLeadData: Omit<Lead, 'id' | 'createdAt' | 'status' | 'score' | 'scoreLabel'>) => {
    // Lead Qualification Scoring Algorithm (0-100)
    let score = 0;

    // Timeline evaluation (Max 40 points)
    if (newLeadData.timeline.includes('Imediato')) {
      score += 40;
    } else if (newLeadData.timeline.includes('2 a 3 meses')) {
      score += 25;
    } else {
      score += 10;
    }

    // Readiness evaluation (Max 30 points)
    if (newLeadData.timeline.includes('projeto arquitetônico pronto')) {
      score += 30;
    } else if (newLeadData.timeline.includes('ideias/rascunhos')) {
      score += 20;
    } else {
      score += 10;
    }

    // Budget evaluation (Max 30 points)
    const budget = newLeadData.budgetRange;
    if (budget.includes('Acima de R$ 75.000') || budget.includes('Mais de R$ 50.000')) {
      score += 30;
    } else if (budget.includes('R$ 35.000') || budget.includes('R$ 25.000')) {
      score += 25;
    } else if (budget.includes('R$ 15.000')) {
      score += 20;
    } else if (budget.includes('R$ 5.000')) {
      score += 15;
    } else {
      score += 5;
    }

    // Assign Score Label
    let scoreLabel: Lead['scoreLabel'] = 'Frio (Informativo)';
    if (score >= 70) {
      scoreLabel = 'Quente (Alta Prioridade)';
    } else if (score >= 45) {
      scoreLabel = 'Morno (Médio)';
    }

    const newLead: Lead = {
      ...newLeadData,
      id: `l-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'Pendente',
      score,
      scoreLabel,
    };

    const updated = [newLead, ...leads];
    saveLeads(updated);
  };

  const handleUpdateLeadStatus = (id: string, status: Lead['status']) => {
    const updated = leads.map(l => l.id === id ? { ...l, status } : l);
    saveLeads(updated);
  };

  const handleDeleteLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    saveLeads(updated);
  };

  // 4. TESTIMONIAL OPERATIONS
  const handleAddTestimonial = (newTestData: Omit<Testimonial, 'id'>) => {
    const newTest: Testimonial = {
      ...newTestData,
      id: `t-${Date.now()}`,
    };
    const updated = [newTest, ...testimonials];
    saveTestimonials(updated);
  };

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonials.filter(t => t.id !== id);
    saveTestimonials(updated);
  };

  // 5. GLOBAL DATABASE OPERATIONS
  const handleClearAllData = () => {
    saveProjects([]);
    saveLeads([]);
    saveTestimonials([]);
  };

  const handleResetToDemoData = () => {
    saveProjects(initialProjects);
    saveLeads(initialLeads);
    saveTestimonials(initialTestimonials);
  };

  // Admin login actions
  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('silvestre_admin_logged');
    setActiveTab('marcenaria');
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen flex flex-col justify-between" id="app-root-container">
      
      {/* Universal navigation bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'admin') {
            setIsAdminLoggedIn(true);
            localStorage.setItem('silvestre_admin_logged', 'true');
          }
        }} 
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleLogout}
      />

      {/* Primary body view content */}
      <main className="flex-grow" id="primary-app-layout">
        {activeTab === 'marcenaria' && (
          <MarcenariaPage 
            projects={projects}
            testimonials={testimonials}
            onSubmitLead={handleAddLead}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioPage 
            projects={projects}
          />
        )}

        {activeTab === 'admin' && (
          <AdminPanel 
            projects={projects}
            leads={leads}
            testimonials={testimonials}
            onAddProject={handleAddProject}
            onEditProject={handleEditProject}
            onDeleteProject={handleDeleteProject}
            onUpdateLeadStatus={handleUpdateLeadStatus}
            onDeleteLead={handleDeleteLead}
            onAddTestimonial={handleAddTestimonial}
            onDeleteTestimonial={handleDeleteTestimonial}
            onClearAllData={handleClearAllData}
            onResetToDemoData={handleResetToDemoData}
          />
        )}
      </main>

      {/* Universal footer */}
      <Footer setActiveTab={setActiveTab} />
      
    </div>
  );
}
