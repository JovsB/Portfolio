"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Menu, X, Mail, Phone, Github, Linkedin, ExternalLink, MapPin } from "lucide-react"

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const skills = {
    languages: ["Python", "Dart (Flutter)", "FastAPI", "Flask", "SQL", "PowerShell"],
    ai: ["TensorFlow/Keras", "Scikit-Learn", "NLTK", "OpenCV", "Deep Learning (CNNs)", "NLP"],
    tools: ["Docker", "Git/GitHub", "Firebase", "Supabase", "VS Code"],
  }

  const projects = [
    {
      title: "CerVis Mobile",
      description:
        "AI-powered cervical cell analysis platform enabling clinicians to efficiently screen and manage patient records with deep learning-powered predictions",
      tech: ["Flutter", "FastAPI", "PyTorch", "Supabase", "PostgreSQL", "Docker"],
      date: "Aug 2024 - Dec 2025",
     
    },
    {
      title: "GSS-Solver",
      description:
        "API implementing Golden Section Search algorithm with interactive visualization dashboard for mathematical problem solving",
      tech: ["FastAPI", "React", "Plotly", "Python"],
      date: "Nov 2023 - Dec 2025",
      github: "#",
      demo: "#",
    },
    {
      title: "NLP Content Moderator & Sentiment Analyzer",
      description:
        "Real-time web application combining spam detection, toxicity classification, and sentiment analysis using machine learning and NLP techniques",
      tech: ["React", "Flask", "Scikit-Learn", "NLTK"],
      date: "Oct 2024",
      github: "#",
    },
    {
      title: "WEST SELECT",
      description:
        "Flutter-based e-commerce mobile application enabling WVSU organizations and community members to buy and sell merchandise with user-friendly interface",
      tech: ["Dart", "Flutter", "Firebase"],
      date: "Nov 2024 - Aug 2025",
      github: "#",
    },
    {
      title: "Windows FileLocator Tool",
      description:
        "High-performance CLI search utility in PowerShell for rapid file discovery across directory structures, improving file retrieval efficiency for system administration",
      tech: ["PowerShell"],
      date: "Aug 2025",
      github: "#",
    },
    {
      title: "Image Object Detection with Deep Learning",
      description:
        "Deep learning model for real-time object detection and image classification using TensorFlow/Keras convolutional neural networks",
      tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
      date: "Sep 2023",
      github: "#",
    },
  ]

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-100">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0f0f0f]/95 backdrop-blur-sm shadow-lg" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-[#00d9ff]">JCB</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex items-center gap-8">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-300 hover:text-[#00d9ff] transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="text-gray-300 hover:text-[#00d9ff] transition-colors"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-gray-300 hover:text-[#00d9ff] transition-colors"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-300 hover:text-[#00d9ff] transition-colors"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-300 hover:text-[#00d9ff]">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1a1a1a] border-t border-[#00d9ff]/20">
            <div className="px-4 pt-2 pb-3 space-y-1">
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-[#00d9ff] hover:bg-[#2a2a2a] rounded transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-[#00d9ff] hover:bg-[#2a2a2a] rounded transition-colors"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-[#00d9ff] hover:bg-[#2a2a2a] rounded transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-[#00d9ff] hover:bg-[#2a2a2a] rounded transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00d9ff]/10 via-transparent to-[#00d9ff]/5" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
            <span className="text-white">Joven Carl Rex P. </span>
            <span className="text-[#00d9ff]">Biaca</span>
          </h1>
          <p className="text-2xl sm:text-3xl lg:text-4xl text-gray-300 mb-4 text-balance">AI, Mobile, and Web Dev</p>
          <p className="text-xl text-gray-400 mb-8 text-balance">Computer Science Student</p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Specializes in ML, mobile/web development, and optimization algorithms
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => scrollToSection("projects")}
              size="lg"
              className="bg-[#00d9ff] hover:bg-[#00b8d9] text-black font-semibold px-8 py-6 text-lg transition-all hover:scale-105"
            >
              View My Work
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              size="lg"
              className="border-[#00d9ff] text-[#00d9ff] hover:bg-[#00d9ff]/10 px-8 py-6 text-lg transition-all hover:scale-105"
            >
              Contact Me
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            About <span className="text-[#00d9ff]">Me</span>
          </h2>
          <Card className="bg-[#2a2a2a] border-[#00d9ff]/20 p-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#00d9ff] mb-4">
                <MapPin size={20} />
                <span className="text-sm font-semibold">Iloilo City</span>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                Computer Science student at West Visayas State University (WVSU) majoring in Artificial Intelligence
                with experience in mobile and web development. Passionate about leveraging machine learning
                and deep learning technologies to solve real-world problems.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Recognized for academic excellence as a{" "}
                <span className="text-[#00d9ff] font-semibold">First, Second, and Third Year Silver Awardee</span>.
                Involved in developing solutions.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Technical <span className="text-[#00d9ff]">Skills</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-[#2a2a2a] border-[#00d9ff]/20 p-6 hover:border-[#00d9ff]/40 transition-all hover:scale-[1.02]">
              <h3 className="text-xl font-bold mb-4 text-[#00d9ff]">Languages & Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#00d9ff]/10 border border-[#00d9ff]/30 rounded-full text-sm text-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="bg-[#2a2a2a] border-[#00d9ff]/20 p-6 hover:border-[#00d9ff]/40 transition-all hover:scale-[1.02]">
              <h3 className="text-xl font-bold mb-4 text-[#00d9ff]">AI & Machine Learning</h3>
              <div className="flex flex-wrap gap-2">
                {skills.ai.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#00d9ff]/10 border border-[#00d9ff]/30 rounded-full text-sm text-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="bg-[#2a2a2a] border-[#00d9ff]/20 p-6 hover:border-[#00d9ff]/40 transition-all hover:scale-[1.02]">
              <h3 className="text-xl font-bold mb-4 text-[#00d9ff]">Dev Tools</h3>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#00d9ff]/10 border border-[#00d9ff]/30 rounded-full text-sm text-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Featured <span className="text-[#00d9ff]">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-[#2a2a2a] border-[#00d9ff]/20 p-6 hover:border-[#00d9ff]/40 transition-all hover:scale-[1.03] hover:shadow-xl hover:shadow-[#00d9ff]/10 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white text-balance">{project.title}</h3>
                  </div>
                  <p className="text-sm text-[#00d9ff] mb-3">{project.date}</p>
                  <p className="text-gray-300 mb-4 leading-relaxed text-pretty">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-[#00d9ff]/10 border border-[#00d9ff]/30 rounded text-xs font-mono text-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Removed GitHub and Demo buttons as requested */}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Get In <span className="text-[#00d9ff]">Touch</span>
          </h2>
          <Card className="bg-[#2a2a2a] border-[#00d9ff]/20 p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <a
                href="mailto:jovencarl.biaca@gmail.com"
                className="flex items-center gap-3 p-4 bg-[#1a1a1a] rounded-lg hover:bg-[#00d9ff]/10 transition-all hover:scale-[1.02] border border-[#00d9ff]/20 hover:border-[#00d9ff]/40"
              >
                <Mail className="text-[#00d9ff]" size={24} />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-white">jovencarl.biaca@gmail.com</p>
                </div>
              </a>
              <a
                href="tel:09358934576"
                className="flex items-center gap-3 p-4 bg-[#1a1a1a] rounded-lg hover:bg-[#00d9ff]/10 transition-all hover:scale-[1.02] border border-[#00d9ff]/20 hover:border-[#00d9ff]/40"
              >
                <Phone className="text-[#00d9ff]" size={24} />
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <p className="text-white">09358934576</p>
                </div>
              </a>
              <a
                href="https://github.com/JovsB"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-[#1a1a1a] rounded-lg hover:bg-[#00d9ff]/10 transition-all hover:scale-[1.02] border border-[#00d9ff]/20 hover:border-[#00d9ff]/40"
              >
                <Github className="text-[#00d9ff]" size={24} />
                <div>
                  <p className="text-sm text-gray-400">GitHub</p>
                  <p className="text-white">github.com/JovsB</p>
                </div>
              </a>
              
            </div>
            <Button
              className="w-full bg-[#00d9ff] hover:bg-[#00b8d9] text-black font-semibold py-6 text-lg transition-all hover:scale-[1.02]"
              asChild
            >
              
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] border-t border-[#00d9ff]/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-gray-400">© 2025 Joven Carl Rex P. Biaca. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-400 hover:text-[#00d9ff] transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-gray-400 hover:text-[#00d9ff] transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-gray-400 hover:text-[#00d9ff] transition-colors"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-400 hover:text-[#00d9ff] transition-colors"
              >
                Contact
              </button>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/JovsB"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#00d9ff] transition-all hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00d9ff] transition-all hover:scale-110">
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:jovencarl.biaca@gmail.com"
                className="text-gray-400 hover:text-[#00d9ff] transition-all hover:scale-110"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
