import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/HomePage/Hero";
import Steps from "../components/HomePage/Steps";
import Enterprise from "../components/HomePage/EnterPrise";
import Testimonials from "../components/HomePage/Testimonials";
import CTASection from "../components/HomePage/CTASection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Steps />
      <Enterprise />
      {/* <Testimonials /> */}
      <CTASection />
      <Footer />
    </>
  );
}
