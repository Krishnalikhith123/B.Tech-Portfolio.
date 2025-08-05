import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "Java", "JavaScript", "C++", "SQL", "HTML/CSS", "React JS"],
      color: "primary"
    },
    {
      title: "AI/ML Technologies",
      skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "OpenCV", "Keras", "NLTK", "Transformers", "pyttsx3/SpeechRecognition"],
      color: "accent"
    },
    {
      title: "Web Development",
      skills: ["React", "Node.js", "HTML5", "CSS3", "Tailwind CSS", "JavaScript", "BootStrap"],
      color: "primary"
    },
    {
      title: "Databases & Tools",
      skills: ["MySQL", "MongoDB", "Git", "Firebase"],
      color: "accent"
    },
    {
      title: "Data Science",
      skills: ["Matplotlib", "Plotly", "Data Visualization", "Pandas", "Numpy"],
      color: "primary"
    },
    {
      title: "Other Technologies",
      skills: ["REST APIs", "Linux", "Fast API", "Requests"],
      color: "accent"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Technical <span className="text-gradient">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit of technologies and frameworks I've mastered 
              through academic projects and hands-on experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={index}
                className="card-gradient border-border/50 hover:border-primary/50 transition-smooth hover:scale-105 card-shadow"
              >
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-center text-foreground">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="outline"
                        className={`
                          hover:scale-110 transition-bounce
                          ${category.color === "primary" 
                            ? "border-primary/50 hover:bg-primary/10 hover:border-primary" 
                            : "border-accent/50 hover:bg-accent/10 hover:border-accent"
                          }
                        `}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Skill Level Indicators */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">
              Proficiency Levels
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { skill: "Python/AI-ML", level: 90 },
                { skill: "Web Development", level: 85 },
                { skill: "Data Science", level: 60 },
                { skill: "Data Structures", level: 80 }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="hsl(var(--border))"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="hsl(var(--primary))"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${item.level * 2.83} 283`}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-semibold text-primary">{item.level}%</span>
                    </div>
                  </div>
                  <h4 className="font-medium text-foreground">{item.skill}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;