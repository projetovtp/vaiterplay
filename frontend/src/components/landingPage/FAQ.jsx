import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqData } from '../../mock/landingMock';
import './FAQ.css';

const FAQ = () => {
  const [openItem, setOpenItem] = useState(null);

  const handleToggle = (id) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <div className="faq-content">
          {/* Header */}
          <div className="faq-header">
            <h2 className="faq-title">
              Dúvidas comuns
            </h2>
            <p className="faq-description">
              Respostas rápidas para as perguntas mais frequentes
            </p>
          </div>

          {/* Accordion */}
          <div className="faq-accordion">
            {faqData.map((faq) => {
              const isOpen = openItem === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}
                >
                  <button
                    type="button"
                    className={`faq-trigger ${isOpen ? 'faq-trigger-open' : ''}`}
                    onClick={() => handleToggle(faq.id)}
                  >
                    <span className="faq-question">{faq.question}</span>
                    <ChevronDown className={`faq-chevron ${isOpen ? 'faq-chevron-open' : ''}`} />
                  </button>
                  <div className={`faq-content-wrapper ${isOpen ? 'faq-content-wrapper-open' : ''}`}>
                    <div className="faq-answer">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
