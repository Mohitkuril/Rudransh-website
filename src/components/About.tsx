import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Target, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Professional Excellence",
    description: "Years of expertise in accounting and tax services"
  },
  {
    icon: Users,
    title: "Client-Focused",
    description: "Personalized solutions for every business"
  },
  {
    icon: Target,
    title: "Accuracy & Compliance",
    description: "Ensuring regulatory compliance at all times"
  },
  {
    icon: TrendingUp,
    title: "Growth Partner",
    description: "Helping your business succeed and grow"
  }
];

const About = () => {
  return (
    <section 
      id="about" 
      className="py-16 md:py-24 bg-background"
      aria-labelledby="about-heading"
      itemScope
      itemType="https://schema.org/AboutPage"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <header className="text-center mb-12 md:mb-16">
            <h2 
              id="about-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 font-[Poppins]"
            >
              About Rudransh & Co.
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto" itemProp="description">
              Your trusted chartered accountant firm for comprehensive accounting, bookkeeping, and tax services in Hyderabad, Telangana. 
              We provide professional financial solutions to help businesses and individuals achieve their goals with expert GST, ITR, and TDS services.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12" role="list">
            {features.map((feature, index) => (
              <article key={index} role="listitem">
                <Card 
                  className="border-border bg-card hover:shadow-[var(--shadow-card-hover)] transition-smooth text-center group cursor-pointer hover:-translate-y-1 hover:border-primary/40 h-full"
                >
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-smooth" aria-hidden="true">
                      <feature.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-smooth" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 font-[Poppins] group-hover:text-primary transition-smooth">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm group-hover:text-foreground transition-smooth">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>

          <Card className="shadow-card border-border">
            <CardContent className="p-8 md:p-12">
              <div className="prose prose-lg max-w-none">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 font-[Poppins]">
                  Why Choose Rudransh & Co. for Your Accounting Needs?
                </h3>
                <div className="grid md:grid-cols-2 gap-6 text-foreground">
                  <article>
                    <h4 className="text-xl font-semibold mb-3 text-primary font-[Poppins]">
                      Expert CA Team
                    </h4>
                    <p className="text-muted-foreground">
                      Our experienced chartered accountants stay updated with the latest tax laws and accounting standards 
                      to provide you with accurate GST, ITR filing, and TDS services in Hyderabad.
                    </p>
                  </article>
                  <article>
                    <h4 className="text-xl font-semibold mb-3 text-primary font-[Poppins]">
                      Comprehensive Services
                    </h4>
                    <p className="text-muted-foreground">
                      From basic bookkeeping to complex audit requirements, we offer a complete range of 
                      accounting and tax services under one roof in Begum Bazar, Hyderabad.
                    </p>
                  </article>
                  <article>
                    <h4 className="text-xl font-semibold mb-3 text-primary font-[Poppins]">
                      Technology-Driven
                    </h4>
                    <p className="text-muted-foreground">
                      We leverage modern accounting software and tools to ensure efficiency, accuracy, 
                      and real-time access to your financial information and tax filings.
                    </p>
                  </article>
                  <article>
                    <h4 className="text-xl font-semibold mb-3 text-primary font-[Poppins]">
                      Trusted Partner
                    </h4>
                    <p className="text-muted-foreground">
                      We build long-term relationships with our clients in Telangana, becoming a trusted advisor 
                      for all their financial, compliance, and tax consultation needs.
                    </p>
                  </article>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
