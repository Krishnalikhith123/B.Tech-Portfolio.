import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, Calendar, ExternalLink, CheckCircle } from "lucide-react";

const Certifications = () => {
  const certifications = [
    {
      title: "AWS Fundamentals: Going Cloud-Native",
      provider: "Coursera - Amazon Web Services",
      date: "June 2024",
      duration: "1 month",
      skills: ["Cloud Computing", "AWS Services", "Infrastructure", "Cloud Security"],
      credentialId: "AWS-COUR-001",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "Object-Oriented Programming in Java Specialization",
      provider: "Coursera - UC San Diego",
      date: "May 2024",
      duration: "3 months",
      skills: ["OOP", "Java", "Data Structures", "Software Design"],
      credentialId: "JAVA-OOP-UCSD",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "AI & ML with Spring Boot",
      provider: "Infosys",
      date: "April 2024",
      duration: "2 months",
      skills: ["AI", "Machine Learning", "Spring Boot", "Java"],
      credentialId: "INFY-AIML-2024",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "MongoDB Basics",
      provider: "MongoDB University",
      date: "March 2024",
      duration: "1 month",
      skills: ["MongoDB", "NoSQL", "CRUD Operations", "Aggregation"],
      credentialId: "MDB-101",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "ISRO Internship Certificate",
      provider: "Indian Space Research Organisation",
      date: "February 2024",
      duration: "1 month",
      skills: ["Research", "Space Applications", "Technical Writing"],
      credentialId: "ISRO-INT-2024",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "Smart India Hackathon 2024 - Participation",
      provider: "Smart India Hackathon",
      date: "January 2024",
      duration: "Hackathon Event",
      skills: ["Teamwork", "Problem Solving", "Prototype Development"],
      credentialId: "SIH-2024-PARTICIPANT",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "NPTEL: Python for Data Science",
      provider: "NPTEL - IIT",
      date: "December 2023",
      duration: "8 weeks",
      skills: ["Python", "Pandas", "NumPy", "Score: 88"],
      credentialId: "NPTEL-PYDS-88",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "NPTEL: Data Analytics and Decision Making",
      provider: "NPTEL - IIT",
      date: "November 2023",
      duration: "8 weeks",
      skills: ["Data Analytics", "Decision Making", "Score: 70"],
      credentialId: "NPTEL-DADM-70",
      verifyLink: "#",
      status: "Completed"
    },
    {
      title: "Python 3 Programming",
      provider: "Coursera - University of Michigan",
      date: "In Progress",
      duration: "2 months",
      skills: ["Python", "Control Flow", "Functions", "Data Structures"],
      credentialId: "PY3-MICH",
      verifyLink: "#",
      status: "In Progress"
    }
  ];

  const completedCerts = certifications.filter(cert => cert.status === "Completed");
  const inProgressCerts = certifications.filter(cert => cert.status === "In Progress");

  return (
    <section id="certifications" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gradient mb-4">
            Certifications & Courses
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Continuous learning through industry-recognized certifications and specialized courses
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Card className="card-gradient border-border/50 text-center p-4">
            <div className="text-2xl font-bold text-gradient">{completedCerts.length}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </Card>
          <Card className="card-gradient border-border/50 text-center p-4">
            <div className="text-2xl font-bold text-gradient">{inProgressCerts.length}</div>
            <div className="text-sm text-muted-foreground">In Progress</div>
          </Card>
          <Card className="card-gradient border-border/50 text-center p-4">
            <div className="text-2xl font-bold text-gradient">5</div>
            <div className="text-sm text-muted-foreground">Platforms</div>
          </Card>
          <Card className="card-gradient border-border/50 text-center p-4">
            <div className="text-2xl font-bold text-gradient">2+</div>
            <div className="text-sm text-muted-foreground">Years Learning</div>
          </Card>
        </div>

        {/* Completed Certifications */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-green-500" />
            Completed Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {completedCerts.map((cert, index) => (
              <Card key={index} className="card-gradient border-border/50 transition-smooth hover:elegant-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <GraduationCap className="w-6 h-6 text-primary mt-1" />
                    <Badge variant="secondary" className="text-xs bg-green-500/20 text-green-400">
                      Completed
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight text-foreground">
                    {cert.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{cert.provider}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{cert.date}</span>
                      </div>
                      <span>•</span>
                      <span>{cert.duration}</span>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2">Skills Gained:</h4>
                      <div className="flex flex-wrap gap-1">
                        {cert.skills.map((skill, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        ID: {cert.credentialId}
                      </span>
                      <Button variant="outline" size="sm" className="text-xs">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Verify
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* In Progress */}
        {inProgressCerts.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-yellow-500" />
              Currently Pursuing
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inProgressCerts.map((cert, index) => (
                <Card key={index} className="card-gradient border-border/50 transition-smooth hover:elegant-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <GraduationCap className="w-6 h-6 text-yellow-500 mt-1" />
                      <Badge variant="secondary" className="text-xs bg-yellow-500/20 text-yellow-400">
                        In Progress
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-tight text-foreground">
                      {cert.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{cert.provider}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Expected: {cert.date}</span>
                        <span>•</span>
                        <span>{cert.duration}</span>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-2">Learning:</h4>
                        <div className="flex flex-wrap gap-1">
                          {cert.skills.map((skill, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
