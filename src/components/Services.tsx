import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, FileText, Calculator, Percent, FileCheck, Building2, BadgeCheck, BarChart3 } from "lucide-react";

const services = [
  {
    icon: BookOpen,
    title: "Accounting",
    description: "Comprehensive accounting solutions tailored to your business needs in Hyderabad",
    keywords: "accounting services hyderabad"
  },
  {
    icon: FileText,
    title: "Book Keeping",
    description: "Accurate and timely maintenance of financial records for businesses",
    keywords: "bookkeeping services hyderabad"
  },
  {
    icon: Percent,
    title: "GST Services",
    description: "Complete GST compliance, registration, filing, and advisory services",
    keywords: "GST registration hyderabad"
  },
  {
    icon: Calculator,
    title: "TDS Returns",
    description: "Expert TDS computation, deduction, and quarterly return filing",
    keywords: "TDS returns filing"
  },
  {
    icon: BadgeCheck,
    title: "GST Registration",
    description: "Hassle-free new GST registration and implementation services",
    keywords: "GST registration telangana"
  },
  {
    icon: FileCheck,
    title: "ITR Filing",
    description: "Expert income tax return preparation and e-filing for individuals & businesses",
    keywords: "ITR filing hyderabad"
  },
  {
    icon: Building2,
    title: "Audit Services",
    description: "Statutory and internal audit services ensuring full compliance",
    keywords: "audit services hyderabad"
  },
  {
    icon: BarChart3,
    title: "Bank Reconciliation",
    description: "Accurate reconciliation of bank statements and accounts for businesses",
    keywords: "bank reconciliation services"
  }
];

const Services = () => {
  return (
    <section 
      id="services" 
      className="py-16 md:py-24 gradient-subtle"
      aria-labelledby="services-heading"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12 md:mb-16">
          <h2 
            id="services-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 font-[Poppins]"
          >
            Our Professional Services
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Comprehensive accounting, tax, and financial solutions to help your business thrive in Hyderabad and across Telangana
          </p>
        </header>

        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          role="list"
        >
          {services.map((service, index) => (
            <article 
              key={index}
              role="listitem"
              itemScope
              itemType="https://schema.org/Service"
              itemProp="itemListElement"
            >
              <Card 
                className="group hover:shadow-[var(--shadow-card-hover)] transition-smooth border-border bg-card hover:-translate-y-2 hover:border-primary/50 cursor-pointer animate-fade-in-up h-full"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex p-4 rounded-full bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-smooth" aria-hidden="true">
                    <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-smooth" />
                  </div>
                  <h3 
                    className="text-xl font-bold text-foreground mb-2 font-[Poppins] group-hover:text-primary transition-smooth"
                    itemProp="name"
                  >
                    {service.title}
                  </h3>
                  <p 
                    className="text-muted-foreground group-hover:text-foreground transition-smooth"
                    itemProp="description"
                  >
                    {service.description}
                  </p>
                  <meta itemProp="provider" content="Rudransh & Co." />
                  <meta itemProp="areaServed" content="Hyderabad, Telangana" />
                </CardContent>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
