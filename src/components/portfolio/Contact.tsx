"use client";

import { useRef } from "react";
import emailjs from "emailjs-com";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;

    emailjs
      .sendForm(
        "service_jl0qpeb",       // 👉 Replace with your actual service ID
        "template_5x1oj9q",      // 👉 Replace with your template ID
        formRef.current,
        "cqevRUkdDDjMCcGiM"        // 👉 Replace with your public key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          formRef.current?.reset();
        },
        (error) => {
          alert("❌ Failed to send message. Please try again later.");
          console.error("EmailJS error:", error);
        }
      );
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I'm always excited to discuss new opportunities, collaborate on interesting 
              projects, or simply connect with fellow developers and tech enthusiasts.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-foreground">
                  Let's Connect!
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Whether you're looking for a passionate developer to join your team, 
                  want to collaborate on an exciting project, or just want to chat about 
                  technology and innovation, I'd love to hear from you.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Email</h4>
                    <p className="text-muted-foreground">krishnalikhith.work@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Phone</h4>
                    <p className="text-muted-foreground">+91 8500402820</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Location</h4>
                    <p className="text-muted-foreground">Nellore, India</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-foreground">Follow Me</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-smooth hover:scale-110">
                    <Github className="w-6 h-6 text-primary" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-lg bg-accent/10 hover:bg-accent/20 flex items-center justify-center transition-smooth hover:scale-110">
                    <Linkedin className="w-6 h-6 text-accent" />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-smooth hover:scale-110">
                    <Mail className="w-6 h-6 text-primary" />
                  </a>
                </div>
              </div>

              <Card className="card-gradient border-border/50">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-3 text-foreground">Current Status</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full animate-glow"></span>
                      <span className="text-muted-foreground">Available for full-time opportunities</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      <span className="text-muted-foreground">Open to freelance projects</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      <span className="text-muted-foreground">Graduating in 2026</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="card-gradient border-border/50 card-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Send me a message</CardTitle>
              </CardHeader>
              <CardContent>
                <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" placeholder="Your full name" className="bg-background/50 border-border/50 focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="your.email@example.com" className="bg-background/50 border-border/50 focus:border-primary" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" name="subject" placeholder="What's this about?" className="bg-background/50 border-border/50 focus:border-primary" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" name="message" placeholder="Tell me about your project, opportunity, or just say hello!" rows={6} className="bg-background/50 border-border/50 focus:border-primary resize-none" />
                  </div>

                  <Button type="submit" size="lg" className="w-full glow-effect hover:scale-105 transition-bounce">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>

                <div className="mt-8 p-4 rounded-lg bg-muted/20 border border-border/30">
                  <p className="text-sm text-muted-foreground text-center">
                    💡 <strong>Pro tip:</strong> Include details about the role, project timeline, 
                    or any specific requirements to help me provide a more relevant respond!!
                   </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
