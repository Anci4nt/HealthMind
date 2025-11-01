import { Card } from "@/components/ui/card";
import { Brain, Activity, Shield, Zap, Users, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Diagnostics",
    description: "Advanced machine learning algorithms analyze medical data with unprecedented accuracy.",
    color: "text-primary"
  },
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description: "Continuous patient monitoring with instant alerts for critical changes.",
    color: "text-secondary"
  },
  {
    icon: Shield,
    title: "Data Security",
    description: "HIPAA-compliant encryption ensuring complete patient privacy and data protection.",
    color: "text-accent"
  },
  {
    icon: Zap,
    title: "Instant Insights",
    description: "Get actionable insights from complex medical data in seconds, not hours.",
    color: "text-primary"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Seamless communication between doctors, nurses, and specialists.",
    color: "text-secondary"
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "Forecast patient outcomes and identify risk factors before they become critical.",
    color: "text-accent"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Powerful Features for
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Modern Healthcare</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to deliver exceptional patient care with cutting-edge AI technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(174_72%_56%_/_0.2)] group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
