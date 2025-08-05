import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Code, Trophy, Target, Zap } from "lucide-react";

const CodingPlatforms = () => {
  const platforms = [
    {
      name: "LeetCode",
      totalQuestions: 120,
      icon: <Code className="w-6 h-6" />,
      stats: [
        { category: "Easy", count: 40, color: "bg-green-500" },
        { category: "Medium", count: 60, color: "bg-yellow-500" },
        { category: "Hard", count: 20, color: "bg-red-500" }
      ],
      topics: [
        { name: "Data Structures", count: 120 },
        { name: "Algorithms", count: 90 },
        { name: "Dynamic Programming", count: 20 },
        { name: "Graph Theory", count: 10 }
      ]
    },
    {
      name: "HackerRank",
      totalQuestions: 160,
      icon: <Trophy className="w-6 h-6" />,
      stats: [
        { category: "Easy", count: 90, color: "bg-green-500" },
        { category: "Medium", count: 40, color: "bg-yellow-500" },
        { category: "Hard", count: 30, color: "bg-red-500" }
      ],
      topics: [
        { name: "Python", count: 40 },
        { name: "Problem Solving", count: 70 },
        { name: "SQL", count: 10 },
        { name: "Data Structures", count: 100 }
      ]
    },
    {
      name: "CodeChef",
      totalQuestions: 180,
      icon: <Target className="w-6 h-6" />,
      stats: [
        { category: "Easy", count: 70, color: "bg-green-500" },
        { category: "Medium", count: 80, color: "bg-yellow-500" },
        { category: "Hard", count: 30, color: "bg-red-500" }
      ],
      topics: [
        { name: "Data Structures", count: 100 },
        { name: "C++", count: 50 },
        { name: "Algorithms", count: 30 }
      ]
    }
  ];

  return (
    <section id="coding-platforms" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gradient mb-4">
            Coding Platforms & Contests
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My journey through competitive programming and problem-solving across various platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {platforms.map((platform, index) => (
            <Card key={platform.name} className="card-gradient border-border/50 transition-smooth hover:elegant-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground">
                  {platform.icon}
                  <span>{platform.name}</span>
                  <Badge variant="secondary" className="ml-auto">
                    {platform.totalQuestions} solved
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Difficulty Breakdown */}
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Difficulty Breakdown</h4>
                  <div className="space-y-3">
                    {platform.stats.map((stat, i) => (
                      <div key={stat.category} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{stat.category}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-muted rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${stat.color}`}
                              style={{ width: `${(stat.count / platform.totalQuestions) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-foreground w-8">{stat.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Topics</h4>
                  <div className="flex flex-wrap gap-2">
                    {platform.topics.map((topic, i) => (
                      <Badge key={topic.name} variant="outline" className="text-xs">
                        {topic.name}: {topic.count}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall Stats */}
        <div className="mt-12 text-center">
          <Card className="card-gradient border-border/50 max-w-md mx-auto">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-gradient mb-4">Total Problems Solved</h3>
              <div className="text-3xl font-bold text-foreground">
                {platforms.reduce((total, platform) => total + platform.totalQuestions, 0)}
              </div>
              <p className="text-muted-foreground text-sm mt-2">Across all platforms</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CodingPlatforms;