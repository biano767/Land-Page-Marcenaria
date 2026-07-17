import React from 'react';
import { Phone, Mail, MapPin, Clock, Hammer, Heart } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  setActiveTab: (tab: 'marcenaria' | 'portfolio' | 'admin') => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-[#261C19] text-[#FCFBF7] border-t border-brand-border/40 font-sans" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16">
          
          {/* Brand & Legacy */}
          <div className="md:col-span-2 space-y-5" id="footer-legacy-column">
            <div className="flex items-center space-x-3.5">
              <div className="bg-white p-2.5 rounded-none border border-brand-border/20">
                <Logo size="sm" showText={false} />
              </div>
              <div>
                <h3 className="font-serif text-xl italic font-normal tracking-wide text-[#FCFBF7]">
                  Silvestre Marcenaria
                </h3>
                <p className="font-sans font-bold text-[#E5E2D9] text-[9px] uppercase tracking-[0.25em] mt-0.5">
                  Design & Precisão Digital
                </p>
              </div>
            </div>
            <p className="text-xs text-[#E5E2D9]/80 leading-relaxed max-w-md">
              Uma história esculpida com amor e precisão. Fundada pelo pai, Samir Silvestre, e expandida pelo filho com tecnologia CNC de ponta. Unimos o respeito ao artesanato tradicional com a precisão da engenharia moderna de móveis.
            </p>
            <div className="flex items-center space-x-2 text-[#E5E2D9] text-xs font-semibold">
              <Hammer className="h-4 w-4" />
              <span className="font-serif italic font-normal text-sm">Criando o Amanhã com a Tradição de Ontem</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4" id="footer-links-column">
            <h4 className="font-sans text-[10px] font-bold text-[#FCFBF7] uppercase tracking-widest border-b border-brand-border/20 pb-2">
              Navegação
            </h4>
            <ul className="space-y-3 text-xs font-semibold uppercase tracking-wider">
              <li>
                <button 
                  onClick={() => setActiveTab('marcenaria')}
                  className="text-[#E5E2D9]/75 hover:text-white hover:underline cursor-pointer"
                >
                  A Marcenaria
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('portfolio')}
                  className="text-[#E5E2D9]/75 hover:text-white hover:underline cursor-pointer"
                >
                  Portfólio de Projetos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('admin')}
                  className="text-[#E5E2D9]/75 hover:text-white hover:underline cursor-pointer"
                >
                  Painel do Marceneiro
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4" id="footer-contact-column">
            <h4 className="font-sans text-[10px] font-bold text-[#FCFBF7] uppercase tracking-widest border-b border-brand-border/20 pb-2">
              Contato & Local
            </h4>
            <ul className="space-y-4 text-xs text-[#E5E2D9]/80 leading-relaxed">
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-[#FCFBF7] shrink-0 mt-0.5" />
                <span>Rua das Cerejeiras, 412 - Distrito Industrial, São Paulo - SP</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-[#FCFBF7] shrink-0" />
                <span>(11) 3987-1243 / (11) 98765-4321</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-[#FCFBF7] shrink-0" />
                <span>contato@silvestremarcenaria.com.br</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="h-4 w-4 text-[#FCFBF7] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold text-[#FCFBF7]">Segunda a Sexta:</p>
                  <p className="text-[#E5E2D9]/60 text-[11px]">08:00h às 18:00h</p>
                  <p className="font-semibold text-[#FCFBF7]">Sábados:</p>
                  <p className="text-[#E5E2D9]/60 text-[11px]">08:00h às 12:00h</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-border/20 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#E5E2D9]/50 font-sans" id="footer-bottom-bar">
          <p>© {new Date().getFullYear()} Silvestre Marcenaria Ltda. Todos os direitos reservados.</p>
          <p className="flex items-center mt-2 sm:mt-0">
            Esculpido com dedicação &nbsp;<Heart className="h-3 w-3 text-brand-brown fill-brand-brown" />&nbsp; e Tecnologia de Precisão.
          </p>
        </div>
      </div>
    </footer>
  );
}
