import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building } from "lucide-react";

const Internships = () => {
  const internships = [
    {
      company: "Indian Space Research Organisation (ISRO)",
      role: "Data Science Intern",
      duration: "Jun 2024 - Aug 2024",
      location: "On-Location",
      type: "Full-time Internship",
      description: "Worked as a Data Science Intern at the Indian Space Research Organisation (ISRO), focusing on processing and managing live raw telemetry data streamed directly from rockets and satellites. Also contributed by developing a graphical user interface to improve data accessibility and visualization.",
      achievements: [
        "Successfully implemented data seeking and seeding techniques to handle high-volume real-time telemetry data.",
        "Developed a GUI application to visualize and monitor live data, improving operator efficiency.",
        "Contributed to streamlining data pipelines for mission-critical systems.",
        "Mentored 2 junior interns on data analysis best practices",
        "Developed a real-time graphs and charts to show the pressure, temperature and atmosphearic conditions inside as well as outside the rocket"
      ],
      technologies: ["Python", "SQL", "Power BI", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Regressions", "Tkinter"],
      learnings: [
        "Gained hands-on experience in real-time data engineering and data stream processing.",
        "Learned to work with mission-critical aerospace data adhering to strict accuracy and performance requirements",
        "Strengthened skills in building user-friendly interfaces for technical users.",
        "Developed a deeper understanding of data acquisition pipelines in the aerospace sector."
      ],
      projects: [
        {
          name: "Telemetry Data Seeding System",
          description: " Designed and implemented tools to manage the inflow of raw telemetry data from launch vehicles and satellites."
        },
        {
          name: "Live Data Visualization GUI",
          description: "Created an intuitive graphical interface to monitor, filter, and analyze live mission data in real time."
        },
        {
          name: "Real-Time Atmosphearic conditions",
          description: "Developed a real-time graphs and charts to show the pressure, temperature and atmosphearic conditions inside as well as outside the rocket"
        }
      ]
    },
    {
      company: "Upwork.com / Freelancer.com",
      role: "Full Stack Developer Free Lancer",
      duration: "Oct 2024 - Now",
      location: "Remote/Online",
      type: "Freelancer Internship",
      description: "Worked as a freelance full stack web developer, building real-world applications for international clients and educational institutions. Delivered fully functional and scalable web platforms tailored to client needs.",
      achievements: [
        "Successfully delivered 3+ full stack applications for international clients with 100% satisfaction.",
        "Designed responsive, mobile-friendly UIs that improved user retention.",
        "Built RESTful APIs and real-time features for dynamic user experiences.",
        "Collaborated with UI/UX designers to implement pixel-perfect designs",
        "Collaborated with clients across time zones, improving communication and project delivery skills."
      ],
      technologies: ["React", "Node.js", "MongoDB", "JavaScript", "HTML5", "CSS3", "Git", "PHP"],
      learnings: [
        "Full-stack web development lifecycle",
        "Database design and optimization",
        "API development and documentation",
        "Responsive design and user experience principles",
        "End-to-end development of scalable web applications."
      ],
      projects: [
        {
          name: "School Management Website",
          description: "Designed and developed a dynamic website for a school including student profiles, attendance, results, and staff login."
        },
        {
          name: "Real-Time Canteen Management System(US Client)",
          description: "Built a real-time web platform for a canteen to manage menus, place live orders, and handle inventory."
        },
        {
          name: "E-Learning platform",
          description: "Developed a multi-user educational collaboration platform with real-time quiz and assignment features."
        }
      ]
    }
  ];

  return (
    <section id="internships" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Professional <span className="text-gradient">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Hands-on industry experience through internships where I've applied 
              theoretical knowledge to solve real-world problems and contributed 
              to meaningful projects.
            </p>
          </div>

          <div className="space-y-8">
            {internships.map((internship, index) => (
              <Card 
                key={index}
                className="card-gradient border-border/50 hover:border-primary/50 transition-smooth card-shadow"
              >
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl font-bold text-foreground mb-2">
                        {internship.role}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                        <Building className="w-5 h-5" />
                        {internship.company}
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {internship.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {internship.location}
                        </div>
                        <Badge variant="outline" className="border-accent/50">
                          {internship.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-4 leading-relaxed">
                    {internship.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-8">
                  {/* Key Achievements */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">Key Achievements:</h4>
                    <ul className="space-y-3">
                      {internship.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-muted-foreground">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Used */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {internship.technologies.map((tech, techIndex) => (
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

                  {/* Projects Worked On */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">Major Projects:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {internship.projects.map((project, projIndex) => (
                        <div 
                          key={projIndex}
                          className="p-4 rounded-lg bg-background/50 border border-border/30"
                        >
                          <h5 className="font-semibold text-foreground mb-2">{project.name}</h5>
                          <p className="text-sm text-muted-foreground">{project.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key Learnings */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-foreground">Key Learnings:</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {internship.learnings.map((learning, learnIndex) => (
                        <div key={learnIndex} className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-sm text-muted-foreground">{learning}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 p-8 rounded-lg card-gradient border border-border/50">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Looking for New Opportunities
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I'm actively seeking full-time opportunities in software engineering, 
              AI/ML, or data science roles where I can contribute my skills and 
              continue learning from experienced professionals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="outline" className="border-primary/50 px-4 py-2">
                Available for Full-time Roles
              </Badge>
              <Badge variant="outline" className="border-accent/50 px-4 py-2">
                Open to Relocation
              </Badge>
              <Badge variant="outline" className="border-primary/50 px-4 py-2">
                Remote-friendly
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Internships;