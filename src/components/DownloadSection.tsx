import { Download, Star, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const DownloadSection = () => {
  return (
    <section className="py-24 relative" id="download">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-card border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Left Content */}
                <div className="p-12 flex flex-col justify-center">
                  <div className="animate-slide-up">
                    <div className="mb-6">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center glass-card glow-pink mb-6">
                        <Smartphone className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    
                    <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                      Download <span className="gradient-text">Super Survey</span>
                    </h2>
                    
                    <p className="text-lg text-muted-foreground mb-8">
                      Available now on Google Play Store. Start earning money today by completing surveys 
                      and converting your Points into real cash with multiple survey providers.
                    </p>

                    {/* App Stats */}
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div className="text-center">
                        <div className="text-2xl font-bold gradient-text">4.8★</div>
                        <div className="text-sm text-muted-foreground">App Rating</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold gradient-text">1K+</div>
                        <div className="text-sm text-muted-foreground">Downloads</div>
                      </div>
                    </div>

                    {/* Download Button */}
                    <a 
                      href="https://play.google.com/store/apps/details?id=com.supersurveys"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="btn-hero w-full group">
                        <Download className="w-5 h-5 mr-2" />
                        Download from Play Store
                        <Star className="w-5 h-5 ml-2 transition-transform group-hover:rotate-12" />
                      </Button>
                    </a>
                  </div>
                </div>

                {/* Right Content - Phone Mockup */}
                <div className="relative p-12 flex items-center justify-center">
                  <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    {/* Phone Frame */}
                    <div className="relative">
                      <div className="w-64 h-96 rounded-[2.5rem] glass-card p-6 glow-cyan">
                        {/* Screen Content */}
                        <div className="w-full h-full rounded-[1.5rem] overflow-hidden relative"
                             style={{ background: 'var(--gradient-hero)' }}>
                          
                          {/* Status Bar */}
                          <div className="flex justify-between items-center p-4 text-xs">
                            <span className="text-foreground">9:41</span>
                            <div className="flex items-center gap-1">
                              <div className="w-4 h-2 rounded-sm border border-foreground/30">
                                <div className="w-3 h-1 bg-accent rounded-sm m-0.5"></div>
                              </div>
                            </div>
                          </div>

                          {/* App Content */}
                          <div className="px-4 space-y-4">
                            <div className="text-center">
                              <h3 className="text-lg font-bold gradient-text">Welcome Back!</h3>
                              <p className="text-sm text-muted-foreground">Ready to earn?</p>
                            </div>

                            {/* Balance Card */}
                            <div className="glass-card p-4 rounded-2xl">
                              <div className="text-sm text-muted-foreground">Total Balance</div>
                              <div className="text-2xl font-bold gradient-text">$120.0</div>
                            </div>

                            {/* Survey Cards */}
                            <div className="space-y-2">
                              <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                                  <Star className="w-4 h-4 text-primary" />
                                </div>
                                <div className="flex-1">
                                  <div className="text-sm font-medium">Quick Survey</div>
                                  <div className="text-xs text-accent">$2.50</div>
                                </div>
                              </div>
                              
                              <div className="glass-card p-3 rounded-xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                                  <Download className="w-4 h-4 text-accent" />
                                </div>
                                <div className="flex-1">
                                  <div className="text-sm font-medium">App Review</div>
                                  <div className="text-xs text-accent">$1.80</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Floating Elements */}
                      <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full float"
                           style={{ background: 'var(--gradient-primary)' }}></div>
                      <div className="absolute -bottom-4 -left-4 w-6 h-6 rounded-full float-delayed"
                           style={{ background: 'var(--gradient-secondary)' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;