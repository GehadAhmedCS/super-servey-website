import { Smartphone, Mail, MapPin, ExternalLink } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold gradient-text">Super Survey</h3>
            <p className="text-muted-foreground">
              Turn your spare time into real money! Complete surveys and earn cash with the most 
              legitimate survey platform featuring multiple providers.
            </p>
            <div className="flex items-center gap-2 text-accent">
              <Smartphone className="w-4 h-4" />
              <span className="text-sm">Available on Play Store</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-muted-foreground hover:text-accent transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-muted-foreground hover:text-accent transition-colors">How It Works</a></li>
              <li><a href="#download" className="text-muted-foreground hover:text-accent transition-colors">Download</a></li>
              <li><a href="#support" className="text-muted-foreground hover:text-accent transition-colors">Support</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#privacy" className="text-muted-foreground hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="text-muted-foreground hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#cookies" className="text-muted-foreground hover:text-accent transition-colors">Cookie Policy</a></li>
              <li><a href="#gdpr" className="text-muted-foreground hover:text-accent transition-colors">GDPR</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground text-sm">support@supersurvey.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground text-sm">Available Worldwide</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Super Survey. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="https://play.google.com/store/apps/details?id=com.supersurveys"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-xl hover:glow-cyan transition-all duration-300 group"
            >
              <span className="text-sm font-medium">View on Play Store</span>
              <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;