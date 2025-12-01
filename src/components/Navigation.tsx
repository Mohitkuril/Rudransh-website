import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: "Services", ariaLabel: "View our accounting services" },
    { href: "#about", label: "About", ariaLabel: "Learn about Rudransh & Co." },
    { href: "#contact", label: "Contact", ariaLabel: "Contact us for consultation" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-elegant border-b border-border" 
          : "bg-transparent"
      }`}
      role="banner"
    >
      <nav 
        className="container mx-auto px-4 sm:px-6 lg:px-8" 
        role="navigation" 
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a 
            href="/" 
            className={`text-xl md:text-2xl font-bold font-[Poppins] transition-smooth ${
              isScrolled ? "text-primary" : "text-primary-foreground"
            }`}
            aria-label="Rudransh & Co. - Home"
          >
            Rudransh & Co.
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6" role="menubar">
              {navLinks.map((link) => (
                <li key={link.href} role="none">
                  <a
                    href={link.href}
                    role="menuitem"
                    aria-label={link.ariaLabel}
                    className={`font-medium transition-smooth hover:opacity-80 ${
                      isScrolled ? "text-foreground" : "text-primary-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="tel:+919394122707" aria-label="Call us at +91-9394122707">
              <Button 
                size="sm" 
                className={`transition-smooth ${
                  isScrolled 
                    ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                    : "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                }`}
              >
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className={`h-6 w-6 ${isScrolled ? "text-foreground" : "text-primary-foreground"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isScrolled ? "text-foreground" : "text-primary-foreground"}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div 
            id="mobile-menu"
            className="md:hidden bg-background/95 backdrop-blur-md rounded-lg shadow-elegant mt-2 p-4 border border-border"
            role="menu"
          >
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href} role="none">
                  <a
                    href={link.href}
                    role="menuitem"
                    aria-label={link.ariaLabel}
                    className="block py-2 text-foreground font-medium hover:text-primary transition-smooth"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li role="none">
                <a 
                  href="tel:+919394122707" 
                  className="block"
                  aria-label="Call us at +91-9394122707"
                >
                  <Button className="w-full bg-primary text-primary-foreground">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
