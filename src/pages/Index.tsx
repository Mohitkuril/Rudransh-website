import { useEffect } from "react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

const Index = () => {
  useEffect(() => {
    // Update document title for SEO
    document.title = "Rudransh & Co. - Best CA Firm & Tax Consultant in Hyderabad | GST, ITR, TDS Services";
  }, []);

  return (
    <div className="min-h-screen">
      {/* Skip to main content for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
      >
        Skip to main content
      </a>
      
      {/* Navigation Header */}
      <Navigation />
      
      {/* Main Content */}
      <main id="main-content" role="main">
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
