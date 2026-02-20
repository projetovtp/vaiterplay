import React from 'react';
import { Check, DollarSign, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import './Pricing.css';

const Pricing = () => {
  const card1Features = [
    'Sem mensalidade fixa',
    'Pague apenas pelo que usar',
    'Pagamento fica como pendente no sistema',
    'Ideal para controle presencial ou clientes fixos',
    'Sem limite de usuários',
    'Suporte incluído'
  ];

  const card2Features = [
    'Agendamento automatizado',
    'Confirmação automática de pagamento',
    'Pagamento online integrado',
    'Reduz trabalho da equipe',
    'Diminui faltas e aumenta ocupação'
  ];

  return (
    <section id="preco" className="pricing-section">
      <div className="pricing-container">
        {/* Header */}
        <div className="pricing-header">
          <h2 className="pricing-title">
            Cobrança{' '}
            <span className="pricing-title-yellow">justa</span>,{' '}
            <span className="pricing-title-blue">previsível</span> e{' '}
            <span className="pricing-title-orange">proporcional</span> ao uso
          </h2>
          <p className="pricing-description">
            O modelo do VaiTerPlay foi pensado para você pagar pelo que realmente usa e pelo resultado gerado — sem surpresa e sem mensalidade desnecessária.
          </p>
        </div>

        <div className="pricing-content">
          {/* Banner de Flexibilidade */}
          <div className="pricing-banner">
            <div className="pricing-banner-content">
              <div className="pricing-banner-icon-wrapper">
                <div className="pricing-banner-icon-container">
                  <DollarSign className="pricing-banner-icon" />
                </div>
              </div>
              <div className="pricing-banner-text">
                <h3 className="pricing-banner-title">
                  Flexibilidade Total de Pagamento
                </h3>
                <p className="pricing-banner-description">
                  Seus clientes podem <strong>pagar online no momento da reserva</strong> ou escolher <strong>pagar presencialmente na quadra</strong>. O sistema marca como "pendente" e você controla tudo pelo painel. Máxima flexibilidade para o cliente e organização para você.
                </p>
              </div>
            </div>
          </div>

          {/* Grid de Cards */}
          <div className="pricing-grid">
            {/* Card 1 - Pagamento na Quadra */}
            <div className="pricing-card pricing-card-orange">
              <div className="pricing-card-header">
                <div className="pricing-card-icon-wrapper pricing-card-icon-wrapper-orange">
                  <DollarSign className="pricing-card-icon pricing-card-icon-orange" />
                </div>
                <h3 className="pricing-card-title">
                  Reservas com Pagamento na Quadra
                </h3>
                <p className="pricing-card-subtitle">
                  Reserva cadastrada pela equipe ou cliente paga presencialmente
                </p>
              </div>
              <div className="pricing-card-price-wrapper">
                <div className="pricing-card-price">
                  <span className="pricing-card-price-value pricing-card-price-value-orange">R$ 1</span>
                  <span className="pricing-card-price-label">por quadra agendada</span>
                </div>
              </div>
              <ul className="pricing-card-features">
                {card1Features.map((item, index) => (
                  <li key={index} className="pricing-card-feature">
                    <Check className="pricing-card-check pricing-card-check-orange" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2 - Pagamento Online */}
            <div className="pricing-card pricing-card-blue">
              <div className="pricing-card-header">
                <div className="pricing-card-icon-wrapper pricing-card-icon-wrapper-blue">
                  <DollarSign className="pricing-card-icon pricing-card-icon-blue" />
                </div>
                <h3 className="pricing-card-title">
                  Reservas com Pagamento Online
                </h3>
                <p className="pricing-card-subtitle">
                  Cliente paga no momento da reserva
                </p>
              </div>
              <div className="pricing-card-price-wrapper">
                <div className="pricing-card-price">
                  <span className="pricing-card-price-value pricing-card-price-value-blue">5%</span>
                  <span className="pricing-card-price-label">sobre o valor da reserva</span>
                </div>
              </div>
              <ul className="pricing-card-features">
                {card2Features.map((item, index) => (
                  <li key={index} className="pricing-card-feature">
                    <Check className="pricing-card-check pricing-card-check-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Trust Badge */}
          <div className="pricing-trust-badge">
            <div className="pricing-trust-badge-content">
              <Check className="pricing-trust-badge-icon" />
              <span className="pricing-trust-badge-text">
                Transparente, simples de entender e fácil de controlar
              </span>
            </div>
          </div>

          {/* CTA Section */}
          <div className="pricing-cta">
            <h3 className="pricing-cta-title">
              Modelo de cobrança justo para o seu negócio
            </h3>
            <p className="pricing-cta-description">
              Sem compromisso, sem mensalidade fixa. Comece hoje e pague apenas pelo que usar.
            </p>
            <Button
              size="lg"
              className="pricing-cta-button"
              onClick={() => {
                const element = document.getElementById('contato');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Solicitar proposta personalizada
              <ArrowRight className="pricing-cta-button-icon" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
