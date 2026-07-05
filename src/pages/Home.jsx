import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/HomePage/Hero";
import Features from "../components/HomePage/Features";
import HowItWorks from "../components/HomePage/HowItWorks";
import UseCases from "../components/HomePage/UseCases";
import ProductShowCase from "../components/HomePage/ProductShowCase";
import CTASection from "../components/HomePage/CTASection";
import Footer from "../components/Footer";
import FAQSection from "../components/HomePage/FAQs";



export default function HomePage() {

  return (

    <>

      <Navbar />
      <div className="section-surface-light">
        <Hero />
      </div>

      <div className="section-surface-white">
        <Features />
      </div>

      <div className="section-surface-light">
        <HowItWorks />
      </div>

      <div className="section-surface-white">
        <UseCases />
      </div>

      <div className="section-surface-light">
        <ProductShowCase />
      </div>

      <div className="section-surface-white">
        <FAQSection />
      </div>

      <CTASection />
      <Footer />

    </>

  );

}


