import React from 'react';
import { MessageCircle, LayoutDashboard, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import celularImage from '../../assets/CELULAR (2).png';
import painelImage from '../../assets/Design sem nome (6).png';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: MessageCircle,
      title: 'WhatsApp da quadra',
      description: 'O cliente agenda direto com o WhatsApp da sua quadra, sem baixar nada.',
      image: celularImage,
      color: '#f5c800'
    },
    {
      number: '02',
      icon: LayoutDashboard,
      title: 'Painel de gestão',
      description: 'Você controla tudo em um painel: agenda por quadra, dados do cliente, histórico e status de pagamento.',
      image: painelImage,
      color: '#37648c'
    },
    {
      number: '03',
      icon: Zap,
      title: 'Automação de atendimento',
      description: 'O VaiTerPlay automatiza respostas rápidas e organiza o atendimento para sua equipe ganhar tempo e consistência.',
      image: 'https://images.unsplash.com/photo-1631490238089-dd6f432133be',
      color: '#ff8219'
    }
  ];

  return (
    <section id="como-funciona" className="howitworks-section">
      <div className="howitworks-container">
        {/* Título */}
        <div className="howitworks-header">
          <h2 className="howitworks-title">
            Um fluxo simples:{' '}
            <span className="howitworks-title-yellow">WhatsApp</span> →{' '}
            <span className="howitworks-title-blue">Sistema</span> →{' '}
            <span className="howitworks-title-orange">Operação redonda</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="howitworks-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`howitworks-step ${isEven ? 'howitworks-step-even' : 'howitworks-step-odd'}`}
              >
                {/* Content */}
                <div className={`howitworks-step-content ${isEven ? '' : 'howitworks-step-content-odd'}`}>
                  {/* Número decorativo */}
                  <div className="howitworks-step-number-wrapper">
                    <span
                      className="howitworks-step-number"
                      style={{ color: step.color }}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Ícone + Título */}
                  <div className="howitworks-step-header">
                    <div
                      className="howitworks-step-icon-wrapper"
                      style={{ backgroundColor: `${step.color}15` }}
                    >
                      <Icon className="howitworks-step-icon" style={{ color: step.color }} />
                    </div>
                    <h3 className="howitworks-step-title">
                      {step.title}
                    </h3>
                  </div>

                  {/* Descrição */}
                  <p className="howitworks-step-description">
                    {step.description}
                  </p>
                </div>

                {/* Image */}
                <div className={`howitworks-step-image-wrapper ${isEven ? '' : 'howitworks-step-image-wrapper-odd'}`}>
                  <div className="howitworks-step-image-container">
                    <img
                      src={step.image}
                      alt={`${step.title} - ${step.description} - VaiTerPlay sistema de agendamento`}
                      loading="lazy"
                      className="howitworks-step-image"
                      width="600"
                      height="400"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="howitworks-cta">
          <p className="howitworks-cta-text">
            Pronto para simplificar a gestão da sua quadra?
          </p>
          <Button
            size="lg"
            className="howitworks-cta-button"
            onClick={() => {
              const element = document.getElementById('contato');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Solicitar demonstração gratuita
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
