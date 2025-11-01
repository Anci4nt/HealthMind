import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, X, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ChatbotWidget = () => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    toast({
      title: "Message Received!",
      description: "Our support team will contact you soon.",
    });
    
    setName("");
    setEmail("");
    setMessage("");
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsOpen(false);
      setIsSubmitted(false);
    }, 2000);
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-2xl z-50 animate-glow-pulse"
        variant="hero"
        size="icon"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>

      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-96 h-auto shadow-2xl border-primary/30 z-50 flex flex-col animate-scale-in overflow-hidden">
          <div className="p-4 bg-gradient-to-r from-primary to-secondary border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">Contact Support</h3>
                <p className="text-xs text-primary-foreground/80">We'll help you shortly</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-background/50 backdrop-blur-sm">
            {isSubmitted ? (
              <div className="text-center space-y-2 py-4">
                <div className="text-4xl">✓</div>
                <p className="text-sm font-medium">Thank you!</p>
                <p className="text-xs text-muted-foreground">Our team will contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium">Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="bg-card/50 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="bg-card/50 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium">Message</label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="bg-card/50 text-sm resize-none"
                    rows={3}
                  />
                </div>
                <Button type="submit" variant="hero" size="sm" className="w-full">
                  <Send className="w-3 h-3 mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </Card>
      )}
    </>
  );
};

export default ChatbotWidget;
