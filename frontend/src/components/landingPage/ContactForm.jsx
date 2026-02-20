import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useToast } from '../../hooks/use-toast';
import { mockFormSubmit } from '../../mock/landingMock';
import { Loader2, Send } from 'lucide-react';
import './ContactForm.css';

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    nomeQuadra: '',
    cidade: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.nome || !formData.whatsapp || !formData.nomeQuadra || !formData.cidade) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await mockFormSubmit(formData);

      toast({
        title: "Sucesso! 🎉",
        description: response.message,
      });

      // Reset form
      setFormData({
        nome: '',
        whatsapp: '',
        nomeQuadra: '',
        cidade: ''
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Algo deu errado. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contato" className="contact-form-section">
      {/* Background Pattern */}
      <div className="contact-form-pattern"></div>

      <div className="contact-form-container">
        <div className="contact-form-content">
          {/* Header */}
          <div className="contact-form-header">
            <h2 className="contact-form-title">
              Quer ver o VaiTerPlay funcionando na{' '}
              <span className="contact-form-title-highlight">sua quadra</span>?
            </h2>
            <p className="contact-form-description">
              Deixe seus dados e a gente te chama no WhatsApp para apresentar o sistema, tirar dúvidas e te mostrar como o VaiTerPlay melhora a operação no dia a dia.
            </p>
          </div>

          {/* Form Container */}
          <div className="contact-form-box">
            <form onSubmit={handleSubmit} className="contact-form">
              {/* Grid de Campos */}
              <div className="contact-form-grid">
                {/* Nome */}
                <div className="contact-form-field">
                  <Label htmlFor="nome" className="contact-form-label">
                    Nome *
                  </Label>
                  <Input
                    id="nome"
                    name="nome"
                    type="text"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Digite seu nome"
                    className="contact-form-input"
                    required
                  />
                </div>

                {/* WhatsApp */}
                <div className="contact-form-field">
                  <Label htmlFor="whatsapp" className="contact-form-label">
                    WhatsApp *
                  </Label>
                  <Input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="Digite seu WhatsApp"
                    className="contact-form-input"
                    required
                  />
                </div>

                {/* Nome da Quadra */}
                <div className="contact-form-field">
                  <Label htmlFor="nomeQuadra" className="contact-form-label">
                    Nome da quadra *
                  </Label>
                  <Input
                    id="nomeQuadra"
                    name="nomeQuadra"
                    type="text"
                    value={formData.nomeQuadra}
                    onChange={handleChange}
                    placeholder="Digite o nome da quadra"
                    className="contact-form-input"
                    required
                  />
                </div>

                {/* Cidade */}
                <div className="contact-form-field">
                  <Label htmlFor="cidade" className="contact-form-label">
                    Cidade *
                  </Label>
                  <Input
                    id="cidade"
                    name="cidade"
                    type="text"
                    value={formData.cidade}
                    onChange={handleChange}
                    placeholder="Digite sua cidade"
                    className="contact-form-input"
                    required
                  />
                </div>
              </div>

              {/* Botão Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="contact-form-button"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="contact-form-button-icon contact-form-button-icon-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="contact-form-button-icon" />
                    Quero ser contatado
                  </>
                )}
              </Button>

              {/* Texto informativo */}
              <p className="contact-form-info">
                Resposta rápida. Sem spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
