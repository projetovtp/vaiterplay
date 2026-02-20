import React from 'react';
import { AlertCircle, Calendar, DollarSign, MessageSquare } from 'lucide-react';
import { Button } from '../ui/button';
import './Problem.css';

const Problem = () => {
  const problems = [
    {
      icon: MessageSquare,
      title: 'O cliente chama e ninguém responde na hora',
      color: '#ff8219'
    },
    {
      icon: Calendar,
      title: 'Dois horários marcados pro mesmo horário',
      color: '#37648c'
    },
    {
      icon: DollarSign,
      title: 'Pagamento pendente vira dor de cabeça',
      color: '#f5c800'
    },
    {
      icon: AlertCircle,
      title: 'Equipe perde tempo repetindo as mesmas informações',
      color: '#ff8219'
    }
  ];

  return (
    <section id="desafios" className="problem-section">
      <div className="problem-container">
        {/* Header */}
        <div className="problem-header">
          <h2 className="problem-title">
            Se você já teve mensagens acumuladas,{' '}
            <span className="problem-title-highlight">você já perdeu reserva</span>.
          </h2>
          <p className="problem-description">
            Se você já lidou com mensagens acumuladas, erros de horário, dificuldade para controlar pagamentos ou tempo perdido respondendo sempre as mesmas perguntas, sabe como isso impacta a ocupação e o profissionalismo do seu espaço. Normalmente o problema não é "falta de organização" — é a falta de uma ferramenta pensada especificamente para quadras esportivas.
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="problem-grid">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className="problem-card"
              >
                <div className="problem-card-content">
                  <div
                    className="problem-card-icon-wrapper"
                    style={{ backgroundColor: `${problem.color}15` }}
                  >
                    <Icon className="problem-card-icon" style={{ color: problem.color }} />
                  </div>
                  <div className="problem-card-text">
                    <h3 className="problem-card-title">
                      {problem.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="problem-cta">
          <Button
            size="lg"
            className="problem-cta-button"
            onClick={() => {
              const element = document.getElementById('contato');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Quero uma solução para isso
          </Button>
          <p className="problem-cta-text">
            Veja como o VaiTerPlay resolve esses problemas
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;
