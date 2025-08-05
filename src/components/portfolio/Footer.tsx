import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/20 border-t border-border/50 py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gradient">G. Krishna Likhith</h3>
              <p className="text-muted-foreground">
                CSE with AI/ML Student passionate about creating innovative 
                solutions and building the future with technology.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://share.google/aRi8GbPXmIsKt8h1H" 
                  className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-smooth hover:scale-110"
                >
                  <Github className="w-5 h-5 text-primary" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/krishna-likhith-61aa34258" 
                  className="w-10 h-10 rounded-lg bg-accent/10 hover:bg-accent/20 flex items-center justify-center transition-smooth hover:scale-110"
                >
                  <Linkedin className="w-5 h-5 text-accent" />
                </a>
                <a 
                  href="https://mail.google.com/mail/u/0/#inbox?compose=CllgCJvqKnJvzFFCFFcrBzGvqbBmzrgCcZPGzTcxmfJKzpqChWszPltsxnVzvmSFJTSVbcCVBbB" 
                  className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-smooth hover:scale-110"
                >
                  <Mail className="w-5 h-5 text-primary" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
              <div className="space-y-2">
                {[
                  { href: "#about", label: "About Me" },
                  { href: "#skills", label: "Skills" },
                  { href: "#projects", label: "Projects" },
                  { href: "#internships", label: "Experience" },
                  { href: "#contact", label: "Contact" }
                ].map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="block text-muted-foreground hover:text-primary transition-smooth"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Get In Touch</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>krishnalikhith.work@gmail.com</p>
                <p>+91 8500402820</p>
                <p>Nellore, India</p>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">
                  Available for internships and full-time opportunities
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-8 border-t border-border/30">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground text-center md:text-left">
                © {currentYear} Gajunaboiena Krishna Likhith. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;