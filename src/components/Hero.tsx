import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

const Hero = () => {
  return (
    <section 
      className="relative min-h-[700px] md:min-h-[800px] flex items-center gradient-hero overflow-hidden pt-16 md:pt-20"
      aria-labelledby="hero-heading"
      itemScope
      itemType="https://schema.org/Organization"
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bS0yIDJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0yLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20 animate-pulse-glow" aria-hidden="true"></div>
      
      {/* Decorative Circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-foreground/5 rounded-full blur-3xl animate-float" aria-hidden="true"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} aria-hidden="true"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Sacred Blessing */}
          <div className="mb-8 animate-fade-in">
            <div className="inline-block px-6 py-3 bg-primary-foreground/10 backdrop-blur-sm rounded-full border border-primary-foreground/20">
              <p className="text-primary-foreground/95 text-sm md:text-base tracking-wide font-medium">
                || श्री गणेशाय नमः ||
              </p>
            </div>
          </div>
          
          {/* Main Heading - H1 for SEO */}
          <h1 
            id="hero-heading"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-primary-foreground mb-6 md:mb-8 animate-fade-in-up font-[Poppins] leading-tight"
            style={{ animationDelay: "0.1s" }}
            itemProp="name"
          >
            Rudransh & Co.
          </h1>
          
          {/* Subtitle with keywords */}
          <p 
            className="text-xl sm:text-2xl md:text-3xl text-primary-foreground/95 mb-4 max-w-3xl mx-auto animate-fade-in-up font-semibold leading-relaxed"
            style={{ animationDelay: "0.2s" }}
            itemProp="description"
          >
            Your Trusted Partner for Professional<br className="hidden sm:block" />
            <span className="text-primary-foreground">Accounting & Tax Services</span>
          </p>
          
          {/* Tagline with local SEO keywords */}
          <p 
            className="text-base sm:text-lg md:text-xl text-primary-foreground/80 mb-10 md:mb-12 max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.25s" }}
          >
            Expert GST, ITR Filing, TDS & Audit Services in Hyderabad, Telangana
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 md:mb-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <a 
              href="tel:+919394122707" 
              className="w-full sm:w-auto"
              aria-label="Call Rudransh & Co. at +91-9394122707"
              itemProp="telephone"
            >
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover:scale-105 shadow-[var(--shadow-card-hover)] text-base md:text-xl px-8 md:px-12 py-6 md:py-8 rounded-xl font-bold transition-smooth hover:shadow-[var(--shadow-glow)] group"
              >
                <Phone className="mr-3 h-6 w-6 group-hover:rotate-12 transition-smooth" aria-hidden="true" />
                Get Free Consultation
              </Button>
            </a>
            <a 
              href="mailto:rudranshcompany@gmail.com" 
              className="w-full sm:w-auto"
              aria-label="Email Rudransh & Co. at rudranshcompany@gmail.com"
              itemProp="email"
            >
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto border-2 border-primary-foreground bg-primary-foreground/5 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground/15 hover:scale-105 text-base md:text-xl px-8 md:px-12 py-6 md:py-8 rounded-xl font-bold transition-smooth group"
              >
                <Mail className="mr-3 h-6 w-6 group-hover:scale-110 transition-smooth" aria-hidden="true" />
                Email Us
              </Button>
            </a>
          </div>
          
          {/* Contact Info Cards with Schema markup */}
          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
            itemScope
            itemType="https://schema.org/ContactPoint"
          >
            <a 
              href="tel:+919394122707" 
              className="flex items-center justify-center gap-3 px-6 py-4 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/20 hover:bg-primary-foreground/20 hover:border-primary-foreground/40 transition-smooth group hover:scale-105"
              aria-label="Primary phone: +91-9394122707"
            >
              <Phone className="h-5 w-5 text-primary-foreground group-hover:scale-110 group-hover:rotate-12 transition-smooth" aria-hidden="true" />
              <span className="text-base md:text-lg font-semibold text-primary-foreground" itemProp="telephone">+91-9394122707</span>
            </a>
            <a 
              href="tel:+917569973388" 
              className="flex items-center justify-center gap-3 px-6 py-4 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/20 hover:bg-primary-foreground/20 hover:border-primary-foreground/40 transition-smooth group hover:scale-105"
              aria-label="Secondary phone: +91-7569973388"
            >
              <Phone className="h-5 w-5 text-primary-foreground group-hover:scale-110 group-hover:rotate-12 transition-smooth" aria-hidden="true" />
              <span className="text-base md:text-lg font-semibold text-primary-foreground">+91-7569973388</span>
            </a>
            <div 
              className="flex items-center justify-center gap-3 px-6 py-4 bg-primary-foreground/10 backdrop-blur-sm rounded-xl border border-primary-foreground/20 group hover:scale-105 transition-smooth cursor-default"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <MapPin className="h-5 w-5 text-primary-foreground flex-shrink-0 group-hover:scale-110 transition-smooth animate-pulse-glow" aria-hidden="true" />
              <span className="text-base md:text-lg font-semibold text-primary-foreground" itemProp="addressLocality">Hyderabad, Telangana</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" aria-hidden="true"></div>
    </section>
  );
};

export default Hero;
