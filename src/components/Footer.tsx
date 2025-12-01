import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="bg-primary text-primary-foreground py-12 md:py-16"
      role="contentinfo"
      itemScope
      itemType="https://schema.org/WPFooter"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* Company Info */}
          <div itemScope itemType="https://schema.org/Organization">
            <h3 className="text-2xl font-bold mb-4 font-[Poppins]" itemProp="name">
              Rudransh & Co.
            </h3>
            <p className="text-primary-foreground/80 text-sm mb-4" itemProp="description">
              Professional chartered accountant firm providing accounting, GST, TDS, ITR filing, and audit services in Hyderabad, Telangana. 
              Your trusted partner for financial excellence.
            </p>
            <p className="text-primary-foreground/70 text-xs">
              || श्री गणेशाय नमः ||
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation">
            <h4 className="text-lg font-semibold mb-4 font-[Poppins]">Quick Links</h4>
            <ul className="space-y-2 text-sm" role="menu">
              <li role="none">
                <a 
                  href="#services" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
                  role="menuitem"
                  aria-label="View our services"
                >
                  Our Services
                </a>
              </li>
              <li role="none">
                <a 
                  href="#about" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
                  role="menuitem"
                  aria-label="Learn about us"
                >
                  About Us
                </a>
              </li>
              <li role="none">
                <a 
                  href="#contact" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth"
                  role="menuitem"
                  aria-label="Contact us"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div itemScope itemType="https://schema.org/LocalBusiness">
            <h4 className="text-lg font-semibold mb-4 font-[Poppins]">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <a 
                    href="tel:+919394122707" 
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth block"
                    aria-label="Call +91-9394122707"
                    itemProp="telephone"
                  >
                    +91 9394122707
                  </a>
                  <a 
                    href="tel:+917569973388" 
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth block"
                    aria-label="Call +91-7569973388"
                  >
                    +91 7569973388
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <a 
                  href="mailto:rudranshcompany@gmail.com" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth break-all"
                  aria-label="Email rudranshcompany@gmail.com"
                  itemProp="email"
                >
                  rudranshcompany@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <address 
                  className="not-italic text-primary-foreground/80"
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <span itemProp="streetAddress">14-8-34, Chudi Bazar Road,<br />Nagarkhana, Begum Bazar,</span><br />
                  <span itemProp="addressLocality">Hyderabad</span>, <span itemProp="addressRegion">Telangana</span> - <span itemProp="postalCode">500012</span>
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/70 text-sm">
            © {currentYear} Rudransh & Co. All rights reserved. | CA Firm in Hyderabad | GST, ITR, TDS Services
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
