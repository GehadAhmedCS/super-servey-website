import { 
  Smartphone, 
  DollarSign, 
  Gift, 
  Shield, 
  Zap, 
  Users,
  TrendingUp,
  Award
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: DollarSign,
    title: "Legitimate Earnings",
    description: "Convert your Points into real cash. Earnings may vary based on survey availability and completion rate.",
    color: "text-primary"
  },
  {
    icon: Smartphone,
    title: "User-Friendly Interface",
    description: "Navigate easily through available surveys with our intuitive and modern app design.",
    color: "text-accent"
  },
  {
    icon: Users,
    title: "Multiple Survey Providers",
    description: "Access various providers like BitLabs to maximize your earning opportunities every day.",
    color: "text-primary"
  },
  {
    icon: TrendingUp,
    title: "Daily Opportunities",
    description: "New surveys available every day. More surveys mean more earning opportunities for you.",
    color: "text-accent"
  },
  {
    icon: Zap,
    title: "Smart Matching",
    description: "Get surveys relevant to your profile. We match you with surveys based on your demographics.",
    color: "text-primary"
  },
  {
    icon: Shield,
    title: "Convenient Notifications",
    description: "Never miss a chance to earn. Enable notifications to get daily reminders about available surveys.",
    color: "text-accent"
  },
  {
    icon: Award,
    title: "Quick Setup",
    description: "Set up your profile quickly by providing basic information like nationality to get started.",
    color: "text-primary"
  },
  {
    icon: Gift,
    title: "Perfect for Spare Time",
    description: "Complete surveys during your commute, while waiting in line, or during any free moments in your day.",
    color: "text-accent"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-24 relative" id="features">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Why Choose <span className="gradient-text">Super Survey</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of users who are already turning their opinions into income with our 
            legitimate earning platform featuring multiple survey providers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="glass-card border-0 hover:scale-105 transition-all duration-300 group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center glass-card group-hover:glow-cyan transition-all duration-300">
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4 gradient-text">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;