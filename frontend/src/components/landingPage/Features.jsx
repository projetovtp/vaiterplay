import React from 'react';
import {
  MessageCircle,
  Calendar,
  Users,
  DollarSign,
  Zap,
  Grid3x3,
  Eye,
  FileText,
  LayoutDashboard
} from 'lucide-react';
import { Button } from '../ui/button';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: MessageCircle,
      title: 'Agendamento pelo WhatsApp',
      description: 'Com o próprio número da quadra',
      color: '#ff8219'
    },
    {
      icon: LayoutDashboard,
      title: 'Gestão total dos agendamentos',
      description: 'Em um painel fácil de usar',
      color: '#37648c'
    },
    {
      icon: Grid3x3,
      title: 'Organização por quadra',
      description: 'Perfeito para arenas e centros esportivos',
      color: '#f5c800'
    },
    {
      icon: Users,
      title: 'Controle de clientes',
      description: 'Nome, telefone e histórico',
      color: '#ff8219'
    },
    {
      icon: DollarSign,
      title: 'Controle de pagamentos',
      description: 'Online ou na quadra — você escolhe',
      color: '#37648c'
    },
    {
      icon: Zap,
      title: 'Atendimento automatizado',
      description: 'O cliente agenda a quadra direto, sem precisar falar com atendente',
      color: '#f5c800'
    },
    {
      icon: Eye,
      title: 'Visão completa da operação',
      description: 'Tudo o que você precisa acompanhar no dia a dia',
      color: '#ff8219'
    },
    {
      icon: FileText,
      title: 'Gestão sem planilhas',
      description: 'Mais agilidade e menos retrabalho',
      color: '#37648c'
    }
  ];

  return (
    <section id="funcionalidades" className="features-section">
      <div className="features-container">
        {/* Header */}
        <div className="features-header">
          <h2 className="features-title">
            Tudo que sua quadra precisa —{' '}
            <span className="features-title-highlight">sem excesso</span>, sem complicação
          </h2>
        </div>

        {/* Grid de Features */}
        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="features-card"
              >
                {/* Ícone */}
                <div
                  className="features-card-icon-wrapper"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <Icon className="features-card-icon" style={{ color: feature.color }} />
                </div>

                {/* Título */}
                <h3 className={`features-card-title ${feature.title === 'Visão completa da operação' ? 'features-card-title-nowrap' : ''}`}>
                  {feature.title}
                </h3>

                {/* Descrição */}
                <p className="features-card-description">
                  {feature.description}
                </p>

                {/* Elemento decorativo */}
                <div
                  className="features-card-decorative"
                  style={{ backgroundColor: feature.color }}
                ></div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="features-cta">
          <Button
            size="lg"
            variant="outline"
            className="features-cta-button"
            onClick={() => {
              const element = document.getElementById('contato');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Ver o VaiTerPlay em ação
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;
