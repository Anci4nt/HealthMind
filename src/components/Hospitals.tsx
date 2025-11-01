import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, ArrowRight } from "lucide-react";

const benefits = [
  "Reduce diagnostic time by 75%",
  "Increase accuracy up to 98%",
  "Lower operational costs significantly",
  "Improve patient satisfaction scores",
  "24/7 AI-powered support",
  "Seamless EHR integration"
];

const Hospitals = () => {
  return (
    <section id="hospitals" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
                For Healthcare Institutions
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                Built for
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Modern Hospitals</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                HealthMind AI integrates seamlessly with your existing infrastructure, enhancing capabilities without disrupting workflows.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                variant="hero" 
                size="lg" 
                className="group"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Schedule Demo
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => alert("Case studies will be available soon!")}
              >
                View Case Studies
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 animate-fade-in-up">
            <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30 hover:shadow-[0_0_30px_hsl(174_60%_45%_/_0.2)] transition-all">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-accent">98%</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                <div className="text-xs text-muted-foreground">Validated by studies</div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-primary/30 hover:shadow-[0_0_30px_hsl(174_72%_56%_/_0.2)] transition-all">
              <div className="space-y-2">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">-75%</div>
                <div className="text-sm text-muted-foreground">Diagnosis Time</div>
                <div className="text-xs text-muted-foreground">Faster decisions</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hospitals;
