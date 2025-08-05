import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered Voice Chatbot",
      description: "An intelligent voice-based chatbot that answers basic math problems, general knowledge questions, and more. Integrated with speech recognition and TTS for natural interactions.",
      techStack: ["Python", "SpeechRecognition", "NLTK", "Tkinter", "Flask", "TTS"],
      features: [
        "Voice input and text-to-speech output",
        "Basic math operations and general knowledge answering",
        "Multilingual support",
        "Fallback to AI for open-ended queries",
        "Desktop-based and web-based versions"
      ],
      github: "#",
      demo: "#",
      category: "AI/ML"
    },
    {
      title: "Real-Time Trading Simulator",
      description: "A full-featured simulator supporting crypto, stocks, ETFs with real-time pricing and mock trading experience. Built for finance learners and analysts.",
      techStack: ["React", "MongoDB", "HTML", "CSS", "JavaScript", "REST APIs"],
      features: [
        "Live pricing updates from online markets",
        "Simulated trading dashboard",
        "Supports crypto, stock, and ETF trades",
        "Portfolio tracking",
        "Mobile-responsive trading interface"
      ],
      github: "#",
      demo: "#",
      category: "Web Development"
    },
    {
      title: "Personal Student Learning System",
      description: "An AI/ML-powered platform that creates tests based on students’ skills and evaluates results to offer performance-based suggestions and improvement areas.",
      techStack: ["Python", "Sklearn", "Tkinter", "Flask", "NLP", "Pandas"],
      features: [
        "Skill-based personalized tests",
        "Difficulty-level based question generation",
        "Answer evaluation and feedback",
        "Result analysis and suggestions",
        "Simple GUI for student interaction"
      ],
      github: "#",
      demo: "#",
      category: "AI/ML"
    },
    {
      title: "Fashion Recommendation System",
      description: "A virtual shopping experience using OpenCV, AR, and ML. It suggests clothing based on preferences and shows real-time try-on simulations.",
      techStack: ["OpenCV", "Python", "AR.js", "TensorFlow", "HTML", "CSS"],
      features: [
        "Virtual try-on using AR",
        "Face and body detection",
        "ML-based style recommendation",
        "Fashion dataset integration",
        "Cross-device compatibility"
      ],
      github: "#",
      demo: "#",
      category: "AI/ML"
    },
    {
      title: "College Canteen/Cafe Booking Website",
      description: "A centralized platform for all campus cafes where students can pre-book meals, check menus, and collect food on arrival.",
      techStack: ["HTML", "CSS", "JavaScript", "MongoDB", "Express", "React"],
      features: [
        "Menu viewing and online ordering",
        "Multi-canteen support across campus",
        "Order tracking and pickup alerts",
        "User login and cart system",
        "Admin panel for vendor control"
      ],
      github: "#",
      demo: "#",
      category: "Web Development"
    },
    {
      title: "Flappy Bird Game",
      description: "A classic flappy bird game clone developed in Java with smooth controls, scoring logic, and difficulty increase over time.",
      techStack: ["Java", "Java Swing", "AWT"],
      features: [
        "Keyboard control",
        "Score counter and high score tracking",
        "Collision detection",
        "Dynamic obstacle generation",
        "Smooth gameplay loop"
      ],
      github: "#",
      demo: "#",
      category: "Java Language"
    },
    {
      title: "Snake Game",
      description: "A simple snake game written in Java with increasing speed and score tracking. Fun, nostalgic and playable offline.",
      techStack: ["Java", "Swing", "OOP"],
      features: [
        "Classic snake game logic",
        "Speed increase with score",
        "Keyboard controls",
        "Game over animation",
        "Grid-based movement"
      ],
      github: "#",
      demo: "#",
      category: "Java Language"
    },
    {
      title: "Global Clock & Alarm App",
      description: "A desktop application in Python that displays time across major cities and allows users to set and manage alarms with custom tones.",
      techStack: ["Python", "Tkinter", "Datetime", "Pytz"],
      features: [
        "Real-time global clock",
        "Custom alarm setting",
        "City-based timezone detection",
        "Alarm ring with sound",
        "Minimalistic GUI"
      ],
      github: "#",
      demo: "#",
      category: "AI/ML"
    },
    {
      title: "FUSE - Global News App",
      description: "A responsive news aggregator that displays top headlines from around the world using full stack development with a Bootstrap focus.",
      techStack: ["HTML", "CSS", "Bootstrap", "JavaScript", "Node.js", "Express"],
      features: [
        "Live news feed via APIs",
        "Category and region filters",
        "Dark/light mode toggle",
        "Search by keyword",
        "Responsive card layout"
      ],
      github: "#",
      demo: "#",
      category: "Web Development"
    },
    {
      title: "Face Recognition System",
      description: "A Python-based face recognition app using OpenCV to identify faces from live camera feed with high accuracy.",
      techStack: ["Python", "OpenCV", "Haar Cascade", "FaceNet"],
      features: [
        "Face detection and labeling",
        "Live webcam support",
        "Real-time recognition",
        "Face registration module",
        "Accuracy > 95% with clean lighting"
      ],
      github: "#",
      demo: "#",
      category: "AI/ML"
    },
    {
      title: "Social Media Content Detector",
      description: "A smart content moderation tool that uses digital image processing and the HSI model to detect and flag nude, violent, or weapon-related images.",
      techStack: ["Python", "OpenCV", "HSI Model", "Sklearn"],
      features: [
        "Detection of NSFW content",
        "Violence and weapon recognition",
        "Color and shape analysis using HSI",
        "Warning signal trigger",
        "Moderation dashboard for review"
      ],
      github: "#",
      demo: "#",
      category: "AI/ML"
    }
  ];

  const categories = ["All", "AI/ML", "Web Development", "Data Science", "Java Language"];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of my technical projects demonstrating expertise in AI/ML, 
              web development, and emerging technologies. Each project represents 
              hands-on experience with cutting-edge tools and methodologies.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={category === "All" ? "default" : "outline"}
                className="hover:scale-105 transition-bounce"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="card-gradient border-border/50 hover:border-primary/50 transition-smooth hover:scale-[1.02] card-shadow group"
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-smooth">
                      {project.title}
                    </CardTitle>
                    <Badge variant="outline" className="border-accent/50 text-accent">
                      {project.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Tech Stack */}
                  <div>
                    <h4 className="font-semibold mb-3 text-foreground">Tech Stack:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex}
                          variant="secondary"
                          className="hover:scale-110 transition-bounce"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div>
                    <h4 className="font-semibold mb-3 text-foreground">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <Button 
                      size="sm" 
                      className="flex-1 hover:scale-105 transition-bounce"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 hover:scale-105 transition-bounce"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Projects Notice */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              Want to see more projects? Check out my GitHub for additional work including 
              academic assignments, hackathon submissions, and open-source contributions.
            </p>
            <Button 
              variant="outline" 
              size="lg"
              className="hover:scale-105 transition-bounce border-primary/30 hover:border-primary"
              asChild
            >
              <a href="https://share.google/aRi8GbPXmIsKt8h1H" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                View All Projects
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
