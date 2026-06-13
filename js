import { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  Download,
  Code,
  Brain,
  Database,
  Globe,
  Cpu,
  Award,
  GraduationCap,
  Briefcase,
  User,
  Zap,
  Layers,
  Terminal,
} from 'lucide-react';

const roles = [
  'AI & Data Science Student',
  'Future Software Engineer',
  'Tech Enthusiast',
];

const skills = [
  { name: 'Python', icon: Code, level: 90 },
  { name: 'C Programming', icon: Terminal, level: 80 },
  { name: 'Java', icon: Cpu, level: 75 },
  { name: 'Machine Learning', icon: Brain, level: 85 },
  { name: 'Data Science', icon: Database, level: 85 },
  { name: 'IoT', icon: Zap, level: 80 },
  { name: 'Web Development', icon: Globe, level: 75 },
  { name: 'Problem Solving', icon: Layers, level: 90 },
];

const projects = [
  {
    title: 'Crashsense',
    description:
      'An intelligent accident detection and alert system using IoT sensors and Machine Learning algorithms to detect vehicle crashes and automatically notify emergency services with location data.',
    tags: ['IoT', 'Machine Learning', 'Python', 'Embedded Systems'],
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '#',
  },
  {
    title: 'Smart Garage using RFID',
    description:
      'A secure automated garage system using RFID technology for authentication, enabling keyless entry, real-time monitoring, and seamless vehicle access management.',
    tags: ['RFID', 'IoT', 'Embedded Systems', 'Automation'],
    image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '#',
  },
];

const certifications = [
  'Machine Learning Specialization - Coursera',
  'Python for Data Science - IBM',
  'Introduction to IoT - Cisco',
  'Data Structures and Algorithms - NPTEL',
  'AWS Cloud Practitioner Essentials',
  'Web Development Bootcamp',
];

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

function TypingAnimation() {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <span className="inline-block">
      {displayText}
      <span className="typing-cursor" />
    </span>
  );
}

function Navbar({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="section-container">
        <div className="flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold gradient-text hover:opacity-80 transition-opacity">
            JS Vignnesh
          </a>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
            ))}
            <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="nav-link" onClick={() => setIsMenuOpen(false)}>{link.name}</a>
              ))}
              <button onClick={toggleTheme} className="flex items-center space-x-2 text-left nav-link">
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl animate-float" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-400 rounded-full mix-blend-multiply filter blur-3xl animate-float animate-delay-200" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl animate-float animate-delay-400" />
      </div>
      <div className="section-container relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <p className="text-primary-600 dark:text-primary-400 font-semibold mb-4 text-lg">Welcome to my portfolio</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
              Hi, I'm <span className="gradient-text">JS Vignnesh</span>
            </h1>
            <div className="h-12 text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8">
              <TypingAnimation />
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mb-8">
              An aspiring AI & Data Science engineer passionate about building intelligent systems, analyzing complex data, and creating innovative solutions that make a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#projects" className="btn-primary"><Briefcase size={20} className="mr-2" />View Projects</a>
              <a href="#contact" className="btn-secondary"><Mail size={20} className="mr-2" />Contact Me</a>
            </div>
          </div>
          <div className="flex-1 flex justify-center animate-fade-in animate-delay-300">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full blur-2xl opacity-50 animate-pulse-slow" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-2xl">
                <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800" alt="JS Vignnesh" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-gray-400 hover:text-primary-500 transition-colors"><ChevronDown size={32} /></a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle max-w-2xl mx-auto">Passionate about technology and continuous learning</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="card p-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg"><User className="text-primary-600 dark:text-primary-400" size={24} /></div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Who I Am</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">I'm JS Vignnesh, a 19-year-old B.E. student specializing in Artificial Intelligence and Data Science. I'm passionate about leveraging technology to solve real-world problems and continuously expanding my knowledge in emerging technologies.</p>
                </div>
              </div>
            </div>
            <div className="card p-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-accent-100 dark:bg-accent-900/30 rounded-lg"><Zap className="text-accent-600 dark:text-accent-400" size={24} /></div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">What Drives Me</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">My curiosity for how machines can learn and make decisions drives me to explore the depths of AI and ML. I believe in building technology that creates positive impact and enhances human capabilities.</p>
                </div>
              </div>
            </div>
            <div className="card p-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg"><Code className="text-primary-600 dark:text-primary-400" size={24} /></div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Beyond Coding</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">When I'm not coding, I enjoy reading tech blogs, contributing to open-source projects, and participating in hackathons. I'm always eager to collaborate on innovative projects.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: '2+', label: 'Major Projects' },
              { number: '6+', label: 'Certifications' },
              { number: '8+', label: 'Technologies' },
              { number: '19', label: 'Years Old' },
            ].map((stat, index) => (
              <div key={index} className="card p-8 text-center hover:scale-105 transition-transform duration-300">
                <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section id="education" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title gradient-text">Education</h2>
          <p className="section-subtitle max-w-2xl mx-auto">My academic journey and qualifications</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-gradient-to-b from-primary-500 to-accent-500" />
            <div className="relative flex items-center justify-between md:justify-normal mb-8 md:odd:flex-row-reverse">
              <div className="md:w-1/2 md:pr-8 md:odd:pr-0 md:odd:pl-8">
                <div className="card p-6 md:odd:ml-auto md:odd:mr-0 max-w-md hover:border-primary-500 transition-colors">
                  <div className="flex items-center space-x-2 mb-4">
                    <GraduationCap className="text-primary-600 dark:text-primary-400" size={20} />
                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">2023 - Present</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Bachelor of Engineering (B.E.)</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">Artificial Intelligence & Data Science</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Currently pursuing my engineering degree with a focus on machine learning, deep learning, data analytics, and intelligent systems development.</p>
                </div>
              </div>
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg" />
            </div>
            <div className="relative flex items-center justify-between md:justify-normal">
              <div className="md:w-1/2 md:pr-8 md:odd:pr-0 md:odd:pl-8">
                <div className="card p-6 md:ml-auto max-w-md hover:border-accent-500 transition-colors">
                  <div className="flex items-center space-x-2 mb-4">
                    <Award className="text-accent-600 dark:text-accent-400" size={20} />
                    <span className="text-sm font-semibold text-accent-600 dark:text-accent-400">2021 - 2023</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Higher Secondary Education</h3>
                  <p className="text-accent-600 dark:text-accent-400 font-medium mb-2">Science Stream (Computer Science)</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Completed higher secondary education with Computer Science as a major, developing foundational knowledge in programming and mathematics.</p>
                </div>
              </div>
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-accent-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title gradient-text">Skills</h2>
          <p className="section-subtitle max-w-2xl mx-auto">Technologies and tools I work with</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div key={skill.name} className="card p-6 text-center group hover:border-primary-500 dark:hover:border-primary-400 transition-all duration-300 hover:scale-105" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                <skill.icon className="text-primary-600 dark:text-primary-400" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{skill.name}</h3>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-1000 ease-out" style={{ width: `${skill.level}%` }} />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{skill.level}%</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title gradient-text">Projects</h2>
          <p className="section-subtitle max-w-2xl mx-auto">Some of my recent work and achievements</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project) => (
            <div key={project.title} className="card overflow-hidden group hover:scale-[1.02] transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (<span key={tag} className="skill-badge text-xs">{tag}</span>))}
                </div>
                <a href={project.link} className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                  View Project<ExternalLink size={16} className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title gradient-text">Certifications</h2>
          <p className="section-subtitle max-w-2xl mx-auto">Professional certifications and courses completed</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <div key={cert} className="card p-6 flex items-center space-x-4 hover:border-accent-500 transition-colors duration-300" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                  <Award className="text-white" size={24} />
                </div>
              </div>
              <p className="font-medium text-gray-900 dark:text-white">{cert}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:jsvignnesh@example.com?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title gradient-text">Get In Touch</h2>
          <p className="section-subtitle max-w-2xl mx-auto">Let's connect and discuss opportunities</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
              <a href="mailto:jsvignnesh@example.com" className="card p-4 flex items-center space-x-4 hover:border-primary-500 transition-colors">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center"><Mail className="text-primary-600 dark:text-primary-400" size={24} /></div>
                <div><p className="text-sm text-gray-500 dark:text-gray-400">Email</p><p className="font-medium text-gray-900 dark:text-white">jsvignnesh@example.com</p></div>
              </a>
              <a href="https://linkedin.com/in/jsvignnesh" target="_blank" rel="noopener noreferrer" className="card p-4 flex items-center space-x-4 hover:border-primary-500 transition-colors">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center"><Linkedin className="text-primary-600 dark:text-primary-400" size={24} /></div>
                <div><p className="text-sm text-gray-500 dark:text-gray-400">LinkedIn</p><p className="font-medium text-gray-900 dark:text-white">linkedin.com/in/jsvignnesh</p></div>
              </a>
              <a href="https://github.com/jsvignnesh" target="_blank" rel="noopener noreferrer" className="card p-4 flex items-center space-x-4 hover:border-primary-500 transition-colors">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center"><Github className="text-primary-600 dark:text-primary-400" size={24} /></div>
                <div><p className="text-sm text-gray-500 dark:text-gray-400">GitHub</p><p className="font-medium text-gray-900 dark:text-white">github.com/jsvignnesh</p></div>
              </a>
            </div>
            <a href="#" className="btn-primary inline-flex mt-4" download><Download size={20} className="mr-2" />Download Resume</a>
          </div>
          <div className="card p-8">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Name</label>
                <input type="text" id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" placeholder="John Doe" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                <input type="email" id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" placeholder="john@example.com" required />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea id="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none" placeholder="Your message..." required />
              </div>
              <button type="submit" className="btn-primary w-full"><Mail size={20} className="mr-2" />Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-gray-900 dark:bg-gray-950 text-white">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold gradient-text mb-2">JS Vignnesh</h3>
            <p className="text-gray-400">AI & Data Science Engineering Student</p>
          </div>
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="mailto:jsvignnesh@example.com" className="hover:text-primary-400 transition-colors"><Mail size={24} /></a>
            <a href="https://linkedin.com/in/jsvignnesh" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors"><Linkedin size={24} /></a>
            <a href="https://github.com/jsvignnesh" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors"><Github size={24} /></a>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} JS Vignnesh. All rights reserved.</p>
          <p className="text-sm mt-2">Built with React, Tailwind CSS & Passion</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(savedTheme === 'dark' || (!savedTheme && prefersDark));
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
