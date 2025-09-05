import { ArrowRight, Download, Star, Users, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import appMockup from "@/assets/iphone-top-bottom-tour.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern">
      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full float" 
             style={{ background: 'var(--gradient-primary)' }}></div>
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full float-delayed"
             style={{ background: 'var(--gradient-secondary)' }}></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 rounded-full float"
             style={{ background: 'var(--gradient-primary)' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-foreground">Super</span>
                <br />
                <span className="text-foreground">Survey</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-lg">
                Turn your spare time into <span className="gradient-cyan-text font-semibold">real money</span>! 
                Complete surveys and earn cash with Super Survey. Convert your opinions into income during your free time.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="glass-card px-6 py-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Active Users</span>
                </div>
                <div className="text-2xl font-bold gradient-text">1K+</div>
              </div>
              <div className="glass-card px-6 py-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Paid Out</span>
                </div>
                <div className="text-2xl font-bold gradient-text">$7k+</div>
              </div>
              <div className="glass-card px-6 py-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">App Rating</span>
                </div>
                <div className="text-2xl font-bold gradient-text">4.8★</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="https://play.google.com/store/apps/details?id=com.supersurveys"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="btn-hero group w-full sm:w-auto">
                  Download Now
                  <Download className="w-5 h-5 ml-2 transition-transform group-hover:translate-y-1" />
                </Button>
              </a>
               <a href="#features">
                   <Button variant="outline" className="btn-secondary group">
                   Learn More
                   <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
              </a>
            </div>
          </div>

          {/* Right Content - App Mockup */}
          <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative z-10">
              <img 
                src={appMockup} 
                alt="Super Survey App Interface" 
                className="w-full max-w-lg mx-auto animate-float glow-pink rounded-3xl"
              />
            </div>
            {/* Glow Effect */}
            <div className="absolute inset-0 animate-pulse-glow rounded-3xl opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;