import React from "react";
import Header from "../components/landingPage/Header";
import Hero from "../components/landingPage/Hero";
import Problem from "../components/landingPage/Problem";
import HowItWorks from "../components/landingPage/HowItWorks";
import Features from "../components/landingPage/Features";
import Benefits from "../components/landingPage/Benefits";
import Pricing from "../components/landingPage/Pricing";
import FAQ from "../components/landingPage/FAQ";
import ContactForm from "../components/landingPage/ContactForm";
import Footer from "../components/landingPage/Footer";
import SEO from "../components/landingPage/SEO";

function LandingPage() {
  return (
    <>
      <SEO />
      <div className="landing-page">
        <Header />
        <main>
          <Hero />
          <Problem />
          <HowItWorks />
          <Features />
          <Benefits />
          <Pricing />
          <FAQ />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default LandingPage;
