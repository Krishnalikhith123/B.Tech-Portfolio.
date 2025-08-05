import { Card, CardContent } from "@/components/ui/card";
import { Brain, Code2, Database, Lightbulb } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "AI/ML Enthusiast",
      description: "Deep learning, neural networks, and machine learning algorithms"
    },
    {
      icon: <Code2 className="w-8 h-8 text-accent" />,
      title: "Full-Stack Developer",
      description: "Modern web technologies and scalable application development"
    },
    {
      icon: <Database className="w-8 h-8 text-primary" />,
      title: "Data Science",
      description: "Data analysis, visualization, and predictive modeling"
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-accent" />,
      title: "Problem Solver",
      description: "Creative solutions to complex technical challenges"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground">
                Passionate Computer Science Student
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a final-year Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, with a parallel interest in Full Stack Development. Pursuing my Bachelor degree in SRM University AP.
My journey in technology began with a deep curiosity about how machines think, learn, and interact with humans — which drew me toward the world of AI and ML. Over time, I also developed a strong interest in building end-to-end software systems, which led me to explore full stack development.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Throughout my academic journey, I’ve built a solid foundation in programming, algorithms, and data structures, along with hands-on experience in machine learning, deep learning, and modern web development frameworks. I enjoy creating intelligent systems that are not only data-driven but also user-centric and scalable.
I’m passionate about solving real-world problems using a blend of AI-powered insights and full stack engineering — aiming to build applications that are both smart and impactful.
              </p>
              <div className="pt-4">
                <h4 className="text-xl font-semibold mb-4">Technical Interests:</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    Machine Learning & Deep Learning
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Full-Stack Web Development
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    Data Science & Analytics
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    Data Structures and Algorithms
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <Card 
                  key={index} 
                  className="card-gradient border-border/50 hover:border-primary/50 transition-smooth hover:scale-105 card-shadow"
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      {item.icon}
                    </div>
                    <h4 className="font-semibold mb-2 text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;