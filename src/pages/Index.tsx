import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Briefcase, TrendingUp, Users, Zap, Star, ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-40">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 gradient-hero opacity-60" />
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 text-primary font-semibold text-sm animate-slide-up shadow-glow">
              <Sparkles className="h-4 w-4" />
              Join 10,000+ Job Seekers Finding Success
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 leading-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-gradient">Discover Your</span>
              <br />
              <span className="text-foreground">Dream Career</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Connect with elite companies, unlock premium opportunities, and accelerate your professional journey with AI-powered job matching.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Button size="lg" asChild className="gradient-primary text-lg px-8 py-6 shadow-glow hover:scale-105 transition-all group">
                <Link to="/jobs">
                  Explore Opportunities
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 border-2 hover:bg-primary/5">
                <Link to="/register">Create Free Account</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Stats Cards */}
        <div className="container mx-auto px-4 relative z-10 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Briefcase, title: "10,000+", desc: "Active job listings", delay: "0s" },
              { icon: Users, title: "500+", desc: "Partner companies", delay: "0.2s" },
              { icon: TrendingUp, title: "95%", desc: "Success rate", delay: "0.4s" },
            ].map((stat, i) => (
              <div
                key={i}
                className="group p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-primary/10 shadow-card hover-lift animate-float"
                style={{ animationDelay: stat.delay }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 mx-auto group-hover:scale-110 transition-transform">
                  <stat.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-4xl mb-2 text-gradient">{stat.title}</h3>
                <p className="text-muted-foreground font-medium">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="text-gradient">Why Choose</span> JobPortal?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to land your dream job, all in one powerful platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { 
                icon: Zap, 
                title: "Instant Apply", 
                desc: "One-click applications to multiple positions with your saved profile",
                color: "from-yellow-500 to-orange-500"
              },
              { 
                icon: Sparkles, 
                title: "AI Matching", 
                desc: "Smart algorithms match you with jobs that fit your skills perfectly",
                color: "from-purple-500 to-pink-500"
              },
              { 
                icon: TrendingUp, 
                title: "Real-time Tracking", 
                desc: "Monitor every application status and never miss an opportunity",
                color: "from-blue-500 to-cyan-500"
              },
              { 
                icon: Star, 
                title: "Top Employers", 
                desc: "Direct access to industry leaders and innovative startups",
                color: "from-green-500 to-teal-500"
              },
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group p-8 rounded-2xl bg-card border border-primary/10 shadow-card hover-lift animate-scale-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Social Proof Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Loved by Job Seekers <span className="text-gradient">Worldwide</span>
            </h2>
            <p className="text-xl text-muted-foreground">Join thousands who found their perfect match</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah Johnson",
                role: "Software Engineer",
                content: "Found my dream job in just 2 weeks! The AI matching is incredibly accurate.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Product Manager",
                content: "Best job platform I've used. The application tracking feature is a game-changer.",
                rating: 5
              },
              {
                name: "Emily Rodriguez",
                role: "UX Designer",
                content: "Simple, fast, and effective. Got multiple interviews within days of signing up!",
                rating: 5
              }
            ].map((testimonial, i) => (
              <div 
                key={i} 
                className="p-8 rounded-2xl bg-card border border-primary/10 shadow-card hover-lift"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse-slow" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center p-12 md:p-16 rounded-3xl bg-gradient-primary shadow-glow border border-white/10 backdrop-blur-sm">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-6">
              Ready to Transform Your Career?
            </h2>
            <p className="text-primary-foreground/90 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of professionals who found their perfect match. Start your journey today – it's completely free!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6 shadow-xl hover:scale-105 transition-all">
                <Link to="/register">Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-primary-foreground hover:bg-white/20">
                <Link to="/jobs">Browse Jobs</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
