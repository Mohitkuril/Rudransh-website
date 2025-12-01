import { useState } from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import ContactFormModal from "./ContactFormModal";

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <ContactFormModal open={isModalOpen} onOpenChange={setIsModalOpen} />
      <section 
        id="contact" 
        className="py-16 md:py-24 bg-background"
        aria-labelledby="contact-heading"
        itemScope
        itemType="https://schema.org/ContactPage"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-12 md:mb-16">
            <h2 
              id="contact-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 font-[Poppins]"
            >
              Contact Rudransh & Co.
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
              Get in touch for expert accounting, GST, ITR filing, and tax consultation services in Hyderabad
            </p>
          </header>

          <div 
            className="max-w-6xl mx-auto"
            itemScope
            itemType="https://schema.org/LocalBusiness"
          >
            <meta itemProp="name" content="Rudransh & Co." />
            
            {/* Primary Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Card className="shadow-card hover:shadow-[var(--shadow-card-hover)] transition-smooth border-border group cursor-pointer hover:border-primary/50 bg-gradient-to-br from-card to-primary/5">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-smooth" aria-hidden="true">
                      <Phone className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-smooth" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl font-[Poppins] mb-3 group-hover:text-primary transition-smooth">
                        Phone Numbers
                      </CardTitle>
                      <div className="space-y-2">
                        <a 
                          href="tel:+919394122707" 
                          className="flex items-center gap-2 text-foreground hover:text-primary transition-smooth font-medium text-lg group/link"
                          aria-label="Call primary number +91-9394122707"
                          itemProp="telephone"
                        >
                          <span className="group-hover/link:translate-x-1 transition-smooth">+91 9394122707</span>
                        </a>
                        <a 
                          href="tel:+917569973388" 
                          className="flex items-center gap-2 text-foreground hover:text-primary transition-smooth font-medium text-lg group/link"
                          aria-label="Call secondary number +91-7569973388"
                        >
                          <span className="group-hover/link:translate-x-1 transition-smooth">+91 7569973388</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-[var(--shadow-card-hover)] transition-smooth border-border group cursor-pointer hover:border-primary/50 bg-gradient-to-br from-card to-primary/5">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-smooth" aria-hidden="true">
                      <Mail className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-smooth" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl font-[Poppins] mb-3 group-hover:text-primary transition-smooth">
                        Email Address
                      </CardTitle>
                      <a 
                        href="mailto:rudranshcompany@gmail.com" 
                        className="text-foreground hover:text-primary transition-smooth font-medium text-lg break-all group-hover:translate-x-1 inline-block"
                        aria-label="Email us at rudranshcompany@gmail.com"
                        itemProp="email"
                      >
                        rudranshcompany@gmail.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Secondary Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-card hover:shadow-[var(--shadow-card-hover)] transition-smooth border-border group cursor-pointer hover:border-primary/50 bg-gradient-to-br from-card to-accent/5">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-smooth" aria-hidden="true">
                      <MapPin className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-smooth" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl font-[Poppins] mb-3 group-hover:text-primary transition-smooth">
                        Office Address
                      </CardTitle>
                      <address 
                        className="not-italic text-foreground font-medium leading-relaxed text-base"
                        itemProp="address"
                        itemScope
                        itemType="https://schema.org/PostalAddress"
                      >
                        <span itemProp="streetAddress">14-8-34, Chudi Bazar Road,<br />Nagarkhana, Begum Bazar,</span><br />
                        <span itemProp="addressLocality">Hyderabad</span>, <span itemProp="addressRegion">Telangana</span> - <span itemProp="postalCode">500012</span>
                      </address>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-[var(--shadow-card-hover)] transition-smooth border-border group cursor-pointer hover:border-primary/50 bg-gradient-to-br from-card to-accent/5">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-smooth" aria-hidden="true">
                      <Clock className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-smooth" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl font-[Poppins] mb-3 group-hover:text-primary transition-smooth">
                        Business Hours
                      </CardTitle>
                      <div itemProp="openingHoursSpecification" itemScope itemType="https://schema.org/OpeningHoursSpecification">
                        <p className="text-foreground font-medium leading-relaxed text-base">
                          <span itemProp="dayOfWeek">Monday - Saturday</span>: <time itemProp="opens">10:00</time> AM - <time itemProp="closes">19:00</time> PM<br />
                          Sunday: By Appointment Only
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-12 md:mt-16 max-w-4xl mx-auto">
            <Card className="shadow-elegant border-border gradient-primary text-primary-foreground overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bS0yIDJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0yLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" aria-hidden="true"></div>
              <CardContent className="p-8 md:p-12 text-center relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 font-[Poppins] animate-fade-in">
                  Ready for Expert Tax Consultation?
                </h3>
                <p className="text-primary-foreground/90 text-base md:text-lg mb-6 animate-fade-in-up">
                  Contact us today for professional accounting, GST registration, and ITR filing services in Hyderabad
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="tel:+919394122707"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary-foreground text-primary rounded-lg font-semibold hover:bg-primary-foreground/90 hover:scale-105 transition-smooth shadow-md hover:shadow-lg"
                    aria-label="Call now for free consultation"
                  >
                    <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                    Call Now - Free Consultation
                  </a>
                  <Button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-primary-foreground text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/10 hover:scale-105 transition-smooth"
                    variant="ghost"
                    aria-label="Send us a message"
                  >
                    <MessageSquare className="mr-2 h-5 w-5" aria-hidden="true" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
