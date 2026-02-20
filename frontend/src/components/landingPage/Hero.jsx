import React from 'react';
import { Button } from '../ui/button';
import { MessageCircle, Play, CheckCircle } from 'lucide-react';
import cestoBolinhaImage from '../../assets/cesto-bolinha.png';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const benefits = [
    'Reservas com o número oficial da quadra no WhatsApp',
    'Painel simples para agenda, clientes e pagamentos',
    'Cliente paga online ou presencial na quadra (flexibilidade total)',
    'Respostas automáticas para não perder clientes por falta de resposta'
  ];

  return (
    <section className="hero-section">
      {/* Background Pattern */}
      <div className="hero-pattern">
        <div className="hero-pattern-inner"></div>
      </div>

      <div className="hero-container">
        <div className="hero-grid">
          {/* Left Content */}
          <div className="hero-content">
            {/* Badge */}
            <div className="hero-badge-wrapper">
              <span className="hero-badge">
                <Play className="hero-badge-icon" />
                Sistema de Agendamento Inteligente
              </span>
            </div>

            {/* Título */}
            <h1 className="hero-title">
              Agende quadras pelo{' '}
              <span className="hero-title-yellow">WhatsApp</span>,{' '}
              <span className="hero-title-blue">Sem planilhas</span>,{' '}
              <span className="hero-title-orange">Sem confusão</span>
            </h1>

            {/* Descrição */}
            <p className="hero-description">
              O VaiTerPlay é o jeito mais simples de gerenciar reservas da sua quadra: automatiza agendamentos, organiza sua operação e melhora o atendimento direto pelo WhatsApp, tudo em um único sistema.
            </p>

            {/* Benefits Bullets */}
            <div className="hero-benefits">
              {benefits.map((benefit, index) => (
                <div key={index} className="hero-benefit-item">
                  <CheckCircle className="hero-benefit-icon" />
                  <p className="hero-benefit-text">{benefit}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="hero-ctas">
              <Button
                size="lg"
                className="hero-btn-primary"
                onClick={scrollToContact}
              >
                Quero ver uma demonstração
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="hero-btn-secondary"
                onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
              >
                <MessageCircle className="hero-btn-icon" />
                Falar no WhatsApp
              </Button>
            </div>

            {/* Texto informativo */}
            <p className="hero-info-text">
              Sem aplicativo novo para o seu cliente. Integração simples.
            </p>
          </div>

          {/* Right Image */}
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <img
                src={cestoBolinhaImage}
                alt="Quadra de beach tennis - VaiTerPlay sistema de agendamento"
                loading="eager"
                className="hero-image"
              />
              <div className="hero-image-overlay"></div>
            </div>

            {/* Floating Card */}
            <div className="hero-floating-card">
              <div className="hero-card-content">
                <div className="hero-card-icon-wrapper">
                  <MessageCircle className="hero-card-icon" />
                </div>
                <div className="hero-card-text">
                  <p className="hero-card-number">100%</p>
                  <p className="hero-card-label">Via WhatsApp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
