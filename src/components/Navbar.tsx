import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">H</span>
            </div>
            <span className="font-bold text-xl">HealthMind AI</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection("features")} className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection("how-it-works")} className="text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </button>
            <button onClick={() => scrollToSection("hospitals")} className="text-muted-foreground hover:text-foreground transition-colors">
              For Hospitals
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </button>
            <Button variant="hero" size="sm" onClick={() => scrollToSection("contact")}>
              Try Demo
            </Button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            <button onClick={() => scrollToSection("features")} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              Features
            </button>
            <button onClick={() => scrollToSection("how-it-works")} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              How It Works
            </button>
            <button onClick={() => scrollToSection("hospitals")} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              For Hospitals
            </button>
            <button onClick={() => scrollToSection("contact")} className="block w-full text-left text-muted-foreground hover:text-foreground transition-colors py-2">
              Contact
            </button>
            <Button variant="hero" className="w-full" onClick={() => scrollToSection("contact")}>
              Try Demo
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
