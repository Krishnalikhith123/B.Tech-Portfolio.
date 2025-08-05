import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen hero-gradient flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iaHNsKHZhcigtLXByaW1hcnkpIC8gMC4yKSIvPgo8L3N2Zz4=')] opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Hi, I'm <span className="text-gradient">Gajunaboina Krishna Likhith</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-muted-foreground mb-6">
              CSE with AI/ML Student & Aspiring Software Engineer 
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Passionate about creating intelligent solutions and building impactful software. 
              Currently pursuing Computer Science with specialization in Artificial Intelligence 
              and Machine Learning in SRM University AP.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-6 justify-center mb-12 animate-slide-in">
            {/* Updated "Get In Touch" button with mailto: */}
            <a href="mailto:krishnalikhith.work@gmail.com">
              <Button 
                size="lg" 
                className="glow-effect hover:scale-105 transition-bounce bg-primary hover:bg-primary/90"
              >
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </Button>
            </a>

            {/* Updated "View Resume" button with link to resume */}
            <a 
              href="/resume.pdf" // Make sure resume.pdf exists in public folder
              target="" 
              rel="noopener noreferrer"
            >
              <Button 
                variant="outline" 
                size="lg"
                className="hover:scale-105 transition-bounce border-primary/30 hover:border-primary"
              >
                View Resume
              </Button>
            </a>
          </div>
          
          <div className="flex gap-6 justify-center mb-16">
            <a 
              href="https://share.google/aRi8GbPXmIsKt8h1H" 
              className="p-3 rounded-full border border-primary/30 hover:border-primary hover:bg-primary/10 transition-smooth hover:scale-110"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/krishna-likhith-61aa34258" 
              className="p-3 rounded-full border border-primary/30 hover:border-primary hover:bg-primary/10 transition-smooth hover:scale-110"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="mailto:krishnalikhith.work@gmail.com" 
              className="p-3 rounded-full border border-primary/30 hover:border-primary hover:bg-primary/10 transition-smooth hover:scale-110"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
          
          <div className="animate-bounce">
            <ArrowDown className="w-6 h-6 mx-auto text-primary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
