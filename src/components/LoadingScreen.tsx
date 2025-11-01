import { useEffect, useState } from "react";

const LoadingScreen = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5" />
      
      <div className="relative z-10 text-center space-y-6">
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-pulse">
            <span className="text-primary-foreground font-bold text-xl">H</span>
          </div>
          <h1 className="text-2xl font-bold">HealthMind AI</h1>
        </div>

        <div className="flex justify-center items-end gap-2 h-12">
          <div className="w-2 h-8 bg-gradient-to-t from-primary to-primary rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
          <div className="w-2 h-8 bg-gradient-to-t from-secondary to-secondary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
          <div className="w-2 h-8 bg-gradient-to-t from-accent to-accent rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
        </div>

        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Initializing Healthcare AI Platform</p>
          <p className="text-xs text-muted-foreground/60">Please wait...</p>
        </div>

        <div className="w-48 h-1 bg-card/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full animate-pulse"
            style={{ 
              animation: "slideRight 2.5s ease-in-out forwards"
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes slideRight {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
