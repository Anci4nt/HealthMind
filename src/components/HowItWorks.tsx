import { Card } from "@/components/ui/card";
import { Upload, Cpu, FileCheck, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Upload Data",
    description: "Securely upload patient records, scans, and medical history to our encrypted platform."
  },
  {
    icon: Cpu,
    number: "02",
    title: "AI Analysis",
    description: "Our advanced AI processes the data using multiple machine learning models."
  },
  {
    icon: FileCheck,
    number: "03",
    title: "Get Insights",
    description: "Receive comprehensive diagnostic reports with confidence scores and recommendations."
  },
  {
    icon: Rocket,
    number: "04",
    title: "Take Action",
    description: "Implement personalized treatment plans with ongoing AI-powered monitoring."
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-background to-accent/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            From data to diagnosis in four simple steps. Our AI-powered platform makes healthcare smarter and faster.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-20" />

          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(174_72%_56%_/_0.2)] h-full group">
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-primary-foreground shadow-lg">
                  {step.number}
                </div>

                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
