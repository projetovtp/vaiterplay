import React from 'react';

const SEO = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "VaiTerPlay",
    "url": "https://vaiterplay.com.br",
    "logo": "https://vaiterplay.com.br/logo.png",
    "description": "Sistema completo de agendamento de quadras esportivas pelo WhatsApp. Automatize reservas, organize sua operação e melhore o atendimento.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+55-51-99184-1353",
      "contactType": "customer service",
      "areaServed": "BR",
      "availableLanguage": "Portuguese"
    },
    "sameAs": [
      "https://www.instagram.com/vaiterplay",
      "https://www.facebook.com/vaiterplay",
      "https://www.linkedin.com/company/vaiterplay",
      "https://www.youtube.com/@vaiterplay"
    ]
  };

  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "VaiTerPlay",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "BRL",
      "description": "Sistema de agendamento de quadras esportivas"
    },
    "description": "Sistema completo de agendamento de quadras esportivas pelo WhatsApp. Automatize reservas, organize sua operação e melhore o atendimento direto pelo WhatsApp, tudo em um único sistema.",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "150"
    },
    "featureList": [
      "Agendamento pelo WhatsApp",
      "Gestão total dos agendamentos",
      "Organização por quadra",
      "Controle de clientes",
      "Controle de pagamentos",
      "Atendimento automatizado",
      "Visão completa da operação",
      "Gestão sem planilhas"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "VaiTerPlay",
    "url": "https://vaiterplay.com.br",
    "description": "Sistema completo de agendamento de quadras esportivas pelo WhatsApp",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://vaiterplay.com.br/?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
};

export default SEO;
