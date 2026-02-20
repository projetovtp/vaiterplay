import React from 'react';
import {
  Clock,
  TrendingUp,
  Shield,
  Users,
  Star,
  BarChart
} from 'lucide-react';
import { Button } from '../ui/button';
import './Benefits.css';

const Benefits = () => {
  const benefits = [
    {
      icon: Clock,
      title: 'Redução do tempo de atendimento',
      description: 'Automatize respostas e economize horas da sua equipe'
    },
    {
      icon: Shield,
      title: 'Menos erros de agenda',
      description: 'Sistema inteligente previne conflitos de horário'
    },
    {
      icon: TrendingUp,
      title: 'Aumento da ocupação',
      description: 'Não perca mais reservas por falta de resposta'
    },
    {
      icon: BarChart,
      title: 'Organização financeira clara',
      description: 'Controle pagamentos online e presenciais em um só lugar'
    },
    {
      icon: Star,
      title: 'Experiência melhor para o cliente',
      description: 'Atendimento rápido e profissional via WhatsApp'
    },
    {
      icon: Users,
      title: 'Atendimento profissional',
      description: 'mesmo sem equipe grande'
    }
  ];

  return (
    <section id="beneficios" className="benefits-section">
      {/* Background Pattern */}
      <div className="benefits-pattern"></div>

      <div className="benefits-container">
        {/* Header */}
        <div className="benefits-header">
          <h2 className="benefits-title">
            Mais ocupação, menos erro e atendimento profissional —{' '}
            <span className="benefits-title-highlight">mesmo com equipe pequena</span>
          </h2>
        </div>

        {/* Grid de Benefits */}
        <div className="benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="benefits-card"
              >
                <div className="benefits-card-content">
                  <div className="benefits-card-icon-wrapper">
                    <div className="benefits-card-icon-container">
                      <Icon className="benefits-card-icon" />
                    </div>
                  </div>
                  <div className="benefits-card-text">
                    <h3 className="benefits-card-title">
                      {benefit.title}
                    </h3>
                    <p className="benefits-card-description">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="benefits-cta">
          <div className="benefits-cta-box">
            <h3 className="benefits-cta-title">
              Transforme sua operação hoje mesmo
            </h3>
            <p className="benefits-cta-description">
              Junte-se aos gestores que já aumentaram sua ocupação e reduziram erros operacionais
            </p>
            <Button
              size="lg"
              className="benefits-cta-button"
              onClick={() => {
                const element = document.getElementById('contato');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Começar agora - É grátis
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
