import React, { useState } from 'react';
import { Menu, X, Lock, ShieldCheck, Heart } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  activeTab: 'marcenaria' | 'portfolio' | 'admin';
  setActiveTab: (tab: 'marcenaria' | 'portfolio' | 'admin') => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
}

export default function Navbar({ activeTab, setActiveTab, isAdminLoggedIn, onLogout }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'marcenaria', label: 'A Marcenaria' },
    { id: 'portfolio', label: 'Portfólio de Projetos' },
  ] as const;

  const handleNavClick = (tab: 'marcenaria' | 'portfolio' | 'admin') => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-border" id="main-navigation-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand Name */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick('marcenaria')}
            id="brand-logo-trigger"
          >
            <div className="w-8 h-8 bg-brand-brown flex items-center justify-center rounded-sm">
              <span className="text-[#FDFCF0] font-serif font-bold text-lg">S</span>
            </div>
            <span className="font-serif text-lg tracking-wide uppercase font-semibold text-brand-brown-dark group-hover:text-brand-brown transition-colors">
              Silvestre Marcenaria
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-widest font-semibold" id="desktop-nav-menu">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`transition-all duration-200 py-1.5 cursor-pointer border-b text-xs uppercase tracking-widest font-semibold ${
                  activeTab === item.id 
                    ? 'text-brand-brown border-brand-brown font-bold' 
                    : 'text-brand-taupe/80 border-transparent hover:text-brand-brown hover:border-brand-brown/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Admin Status / Access */}
          <div className="hidden md:flex items-center space-x-4">
            {isAdminLoggedIn ? (
              <div className="flex items-center space-x-3 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg" id="admin-logged-badge">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-800 font-sans">Modo Administrador</span>
                <button
                  onClick={() => handleNavClick('admin')}
                  className={`text-xs font-bold text-brand-brown hover:text-brand-green underline cursor-pointer`}
                >
                  Painel
                </button>
                <button
                  onClick={onLogout}
                  className="text-xs font-medium text-red-600 hover:text-red-800 hover:underline cursor-pointer"
                >
                  Sair
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('admin')}
                className={`flex items-center space-x-2 px-4 py-1.5 border transition-all duration-200 text-xs uppercase tracking-widest font-semibold cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-brand-brown text-white border-brand-brown'
                    : 'border-brand-brown text-brand-brown hover:bg-brand-brown hover:text-white'
                }`}
                id="admin-access-btn"
              >
                <Lock className="h-3 w-3" />
                <span>Admin</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            {isAdminLoggedIn && (
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" title="Admin Ativo" />
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-brand-brown hover:text-brand-green hover:bg-black/5 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-beige border-b border-brand-border px-4 pt-2 pb-6 space-y-3" id="mobile-nav-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-md font-sans font-semibold text-sm transition-colors uppercase tracking-wider ${
                activeTab === item.id
                  ? 'bg-brand-brown/10 text-brand-brown font-bold'
                  : 'text-brand-taupe hover:bg-black/5 hover:text-brand-brown'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="border-t border-brand-border pt-3">
            {isAdminLoggedIn ? (
              <div className="space-y-2">
                <div className="flex items-center space-x-2 px-3 py-1 text-emerald-800 bg-emerald-50 rounded border border-emerald-200">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span className="text-xs font-semibold font-sans">Administrador Logado</span>
                </div>
                <button
                  onClick={() => handleNavClick('admin')}
                  className="block w-full text-center px-3 py-2 bg-brand-brown text-white rounded-md font-sans text-sm font-semibold hover:bg-brand-brown/90"
                >
                  Ir para o Painel
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-center px-3 py-2 bg-red-50 text-red-700 border border-red-200 rounded-md font-sans text-sm font-medium hover:bg-red-100"
                >
                  Desconectar Painel
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('admin')}
                className="flex items-center justify-center space-x-2 w-full px-3 py-2.5 rounded-md font-sans font-semibold text-xs tracking-wider uppercase bg-brand-brown text-white hover:bg-brand-brown/90 transition-colors"
              >
                <Lock className="h-4 w-4" />
                <span>Painel do Marceneiro (Admin)</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
