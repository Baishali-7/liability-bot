import React from "react";
import Header from "../components/Header";
import { Hero } from "../components/Hero";
import { FeaturesSection } from "../components/Feature";
import { Dashboard } from "../components/Dashboard";
import { DashboardSection } from "../components/DashboardSection";
import { WorkflowComparison } from "../components/Comparison";
import { WorkflowSection } from "../components/Workflow";
import { LiabilityBot } from "../components/Chatbot";
import { ContactSection } from "../components/Contact";
import Footer from "../components/Footer";

const Preview = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturesSection />
      <DashboardSection />
      <LiabilityBot />
      <WorkflowSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Preview;
