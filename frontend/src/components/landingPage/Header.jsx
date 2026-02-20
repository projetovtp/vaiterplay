import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, LogIn } from 'lucide-react';
import { Button } from '../ui/button';
import logo from '../../assets/Logos PNG - Vai Ter Play_Logotipo-03 (4).png';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { label: 'Desafios', id: 'desafios' },
    { label: 'Como funciona', id: 'como-funciona' },
    { label: 'Funcionalidades', id: 'funcionalidades' },
    { label: 'Benefícios', id: 'beneficios' },
    { label: 'Preço', id: 'preco' },
    { label: 'Dúvidas', id: 'faq' },
    { label: 'Contato', id: 'contato' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // 1. Controlar background ao fazer scroll
      setIsScrolled(scrollY > 20);

      // 2. Detectar seção ativa
      const sections = ['desafios', 'como-funciona', 'funcionalidades', 'beneficios', 'preco', 'faq', 'contato'];
      const scrollPosition = scrollY + 100;

      // Verificar de baixo para cima qual seção está visível
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }

      // Limpar seção ativa se estiver no topo
      if (scrollY < 100) {
        setActiveSection('');
      }
    };

    // Adicionar listener
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Verificar no mount

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : 'header-default'}`}>
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <div 
            className="header-logo" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            role="button"
            aria-label="Voltar ao topo"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <img
              src={logo}
              alt="VaiTerPlay - Sistema de agendamento de quadras"
              className="header-logo-img"
              width="120"
              height="40"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="header-nav-desktop">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`header-nav-link ${isActive ? 'header-nav-link-active' : ''}`}
                >
                  {link.label}
                  {isActive && <span className="header-nav-indicator"></span>}
                </button>
              );
            })}
          </nav>

          {/* CTA Buttons - Desktop */}
          <div className="header-cta-desktop">
            <Button
              variant="outline"
              className="header-btn-entrar"
              onClick={() => navigate('/login')}
            >
              <LogIn className="header-btn-icon" />
              Entrar
            </Button>
            <Button
              className="header-btn-whatsapp"
              onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
            >
              Falar no WhatsApp
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="header-mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="header-mobile-icon" />
            ) : (
              <Menu className="header-mobile-icon" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="header-mobile-menu">
            <nav className="header-mobile-nav">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;

                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`header-mobile-link ${isActive ? 'header-mobile-link-active' : ''}`}
                  >
                    {link.label}
                  </button>
                );
              })}

              {/* Botões CTA Mobile */}
              <div className="header-mobile-cta">
                <Button
                  variant="outline"
                  className="header-mobile-btn-entrar"
                  onClick={() => {
                    navigate('/login');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <LogIn className="header-btn-icon" />
                  Entrar
                </Button>
                <Button
                  className="header-mobile-btn-whatsapp"
                  onClick={() => {
                    window.open('https://wa.me/5511999999999', '_blank');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Falar no WhatsApp
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
