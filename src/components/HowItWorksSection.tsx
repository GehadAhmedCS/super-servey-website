import { Download, Search, DollarSign, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    step: "01",
    icon: Download,
    title: "Get Started Quickly",
    description: "Download Super Survey from Play Store and select any survey provider like BitLabs to begin your earning journey."
  },
  {
    step: "02",
    icon: Search,
    title: "Set Up Your Profile",
    description: "Provide basic information like your nationality. This helps us match you with surveys that are relevant to you."
  },
  {
    step: "03",
    icon: DollarSign,
    title: "Complete Surveys & Earn",
    description: "Complete surveys to earn Points, then convert your Points into real cash. Receive new surveys daily!"
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 relative" id="how-it-works">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start earning in 3 simple steps. It's that easy!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-4 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <Card className="glass-card border-0 hover:scale-105 transition-all duration-300 group relative z-10">
                <CardContent className="p-8 text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-8">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold glass-card">
                      <span className="gradient-text">{step.step}</span>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="mb-6 mt-4">
                    <div className="w-20 h-20 mx-auto rounded-3xl flex items-center justify-center glass-card group-hover:glow-pink transition-all duration-300">
                      <step.icon className="w-10 h-10 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-4 gradient-text">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>

              {/* Arrow */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-8 transform -translate-y-1/2 z-20">
                  <ArrowRight className="w-8 h-8 text-accent animate-pulse" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="glass-card p-8 rounded-3xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Ready to Start Earning?
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              Download Super Survey now and turn your opinions into income! Complete surveys during your commute, 
              while waiting in line, or during your free time. It's the perfect way to earn extra money using 
              the spare moments in your day.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 text-accent">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <span>Multiple survey providers</span>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <span>Daily opportunities</span>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <span>Smart notifications</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;