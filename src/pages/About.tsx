import Navbar from "@/components/Navbar";
import { Target, Heart, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              About JobPortal
            </h1>
            <p className="text-xl text-muted-foreground">
              Connecting talent with opportunity since 2024
            </p>
          </div>

          <div className="prose prose-lg mx-auto mb-16">
            <p className="text-lg text-muted-foreground leading-relaxed">
              JobPortal is more than just a job board – we're your career companion. We understand that finding the right job isn't just about matching skills to requirements; it's about finding a place where you can grow, contribute, and thrive.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description: "To make job searching effortless and empower every professional to find their dream career."
              },
              {
                icon: Heart,
                title: "Our Values",
                description: "Transparency, innovation, and putting people first in everything we do."
              },
              {
                icon: Lightbulb,
                title: "Our Vision",
                description: "A world where everyone loves what they do and companies find perfect matches."
              }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-card shadow-card">
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <item.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="p-8 rounded-2xl bg-gradient-primary text-center shadow-glow">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Join Our Community
            </h2>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              Be part of a growing network of professionals and companies creating meaningful connections every day.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
