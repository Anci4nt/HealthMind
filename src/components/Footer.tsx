
const Footer = () => {
  return (
    <footer className="bg-card/30 backdrop-blur-sm border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">H</span>
            </div>
            <span className="font-bold">HealthMind AI</span>
          </div>

          <p className="text-muted-foreground text-sm">
            © 2025 HealthMind AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
