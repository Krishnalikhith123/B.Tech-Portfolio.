import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Star, Calendar, MapPin } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      title: "Smart India Hackathon 2023",
      type: "Hackathon",
      position: "Winner",
      date: "December 2023",
      location: "National Level",
      description: "Developed an AI-powered solution for smart city management using IoT sensors and machine learning algorithms",
      icon: <Trophy className="w-6 h-6 text-yellow-500" />,
      badge: "1st Place"
    },
    {
      title: "TechFest College Hackathon",
      type: "Hackathon",
      position: "Runner-up",
      date: "October 2023",
      location: "College Level",
      description: "Created a blockchain-based voting system with enhanced security features and real-time analytics",
      icon: <Medal className="w-6 h-6 text-gray-400" />,
      badge: "2nd Place"
    },
    {
      title: "Google Code-in",
      type: "Competition",
      position: "Finalist",
      date: "January 2023",
      location: "International",
      description: "Contributed to open-source projects and completed coding challenges in machine learning domain",
      icon: <Award className="w-6 h-6 text-blue-500" />,
      badge: "Finalist"
    },
    {
      title: "ICPC Regional Programming Contest",
      type: "Programming Contest",
      position: "Top 50",
      date: "November 2023",
      location: "Regional Level",
      description: "Competed in algorithmic programming challenges and solved complex data structure problems",
      icon: <Star className="w-6 h-6 text-purple-500" />,
      badge: "Top 50"
    },
    {
      title: "Dean's List Academic Excellence",
      type: "Academic",
      position: "Honor",
      date: "2022-2023",
      location: "University",
      description: "Maintained CGPA above 9.0 and recognized for outstanding academic performance",
      icon: <Award className="w-6 h-6 text-green-500" />,
      badge: "Dean's List"
    },
    {
      title: "Best Innovation Award",
      type: "Project Competition",
      position: "Winner",
      date: "September 2023",
      location: "College Level",
      description: "Developed an AI chatbot for mental health support with NLP and sentiment analysis",
      icon: <Trophy className="w-6 h-6 text-orange-500" />,
      badge: "Innovation Award"
    }
  ];

  return (
    <section id="achievements" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gradient mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of my accomplishments in hackathons, competitions, and academic excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <Card key={index} className="card-gradient border-border/50 transition-smooth hover:elegant-shadow group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {achievement.icon}
                    <Badge variant="secondary" className="text-xs">
                      {achievement.badge}
                    </Badge>
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight text-foreground group-hover:text-gradient transition-smooth">
                  {achievement.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{achievement.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{achievement.location}</span>
                  </div>
                  <div className="text-sm text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {achievement.type}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="card-gradient border-border/50 text-center p-6">
            <div className="text-2xl font-bold text-gradient">6</div>
            <div className="text-sm text-muted-foreground">Total Achievements</div>
          </Card>
          <Card className="card-gradient border-border/50 text-center p-6">
            <div className="text-2xl font-bold text-gradient">3</div>
            <div className="text-sm text-muted-foreground">Hackathon Wins</div>
          </Card>
          <Card className="card-gradient border-border/50 text-center p-6">
            <div className="text-2xl font-bold text-gradient">2</div>
            <div className="text-sm text-muted-foreground">National Level</div>
          </Card>
          <Card className="card-gradient border-border/50 text-center p-6">
            <div className="text-2xl font-bold text-gradient">1</div>
            <div className="text-sm text-muted-foreground">International</div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Achievements;