import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation,
  useParams
} from "react-router-dom";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Globe,
  Phone, 
  FileText, 
  ExternalLink,
  ChevronDown,
  Award,
  Users,
  Search,
  Cpu,
  Code2,
  Menu,
  X as CloseIcon,
  Home,
  User as UserIcon,
  Briefcase,
  Terminal,
  MessageSquare,
  ArrowLeft,
  Settings
} from "lucide-react";
import NeuralNetworkBackground from "./components/NeuralNetworkBackground";
import DoodleSticker from "./components/DoodleSticker";
import ProjectCard from "./components/ProjectCard";
import SkillsOrbit from "./components/SkillsOrbit";
import JarvisAssistant from "./components/JarvisAssistant";

interface Project {
  id: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  github?: string;
  deployment?: string;
  linkedin?: string;
}

interface Profile {
  name: string;
  headline: string;
  subheadline: string;
  bio: string[];
  about: string;
  education: any[];
  experience: any[];
  activities: string[];
  projects: Project[];
  skills: any;
  contact: any;
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "About", path: "/about", icon: <UserIcon size={18} /> },
    { name: "Experience", path: "/experience", icon: <Briefcase size={18} /> },
    { name: "Projects", path: "/projects", icon: <Terminal size={18} /> },
    { name: "Contact", path: "/contact", icon: <MessageSquare size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 no-print">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/80 backdrop-blur-md doodle-border px-6 py-3 shadow-lg">
        <Link to="/" className="text-2xl font-display font-black text-ink uppercase tracking-tighter">
          EEKSHITH SAI<span className="text-clay">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`flex items-center gap-2 font-display font-bold transition-colors hover:text-clay ${location.pathname === link.path ? "text-clay underline underline-offset-4" : "text-ink"}`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-ink" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <CloseIcon size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-6 right-6 bg-white doodle-border p-6 shadow-2xl md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 font-display font-bold p-3 rounded-xl transition-colors ${location.pathname === link.path ? "bg-clay text-white" : "text-ink hover:bg-ivory"}`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HomePage = ({ profile }: { profile: Profile }) => (
  <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative mb-8"
    >
      <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden doodle-border p-2 bg-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
  <img 
    src="/profile.jpg"
    alt={profile.name}
    className="w-full h-full object-cover rounded-2xl"
  />
</div>
      <motion.div 
        animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -top-6 -right-6 p-5 bg-clay text-white rounded-2xl shadow-xl doodle-border"
      >
        <Cpu size={40} />
      </motion.div>
      <div className="absolute -bottom-6 -left-6 p-4 bg-sage text-white rounded-2xl shadow-xl doodle-border -rotate-6">
        <span className="font-display font-bold text-sm">AI Engineer</span>
      </div>
    </motion.div>

    <div className="text-center max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <span className="px-4 py-1 bg-clay/10 text-clay font-mono text-sm font-bold rounded-full uppercase tracking-widest mb-4 inline-block">
          Welcome to my Lab
        </span>
        <h1 className="text-6xl sm:text-8xl font-display font-black text-ink leading-tight">
          {profile.name}
        </h1>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4 mb-12"
      >
        <p className="text-2xl sm:text-3xl text-clay font-bold tracking-tight">
          {profile.subheadline}
        </p>
        <div className="max-w-2xl mx-auto text-lg sm:text-xl text-ink/70 font-medium leading-relaxed">
          {profile.bio.map((line, i) => (
            <p key={i} className="mb-2">{line}</p>
          ))}
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap justify-center gap-6"
      >
        <Link to="/projects" className="group relative px-10 py-5 bg-clay text-white font-display font-bold text-lg rounded-2xl shadow-2xl hover:scale-105 transition-all doodle-border overflow-hidden">
          <span className="relative z-10 flex items-center gap-2">
            Explore My Work <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
          </span>
        </Link>
        <Link to="/contact" className="px-10 py-5 bg-white text-clay font-display font-bold text-lg rounded-2xl shadow-2xl hover:scale-105 transition-all doodle-border">
          Get in Touch
        </Link>
      </motion.div>
    </div>
  </section>
);

const AboutPage = ({ profile }: { profile: Profile }) => (
  <section className="py-32 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h2 className="text-4xl font-display mb-8 flex items-center gap-4">
          <span className="p-3 bg-clay text-white rounded-2xl doodle-border">01</span>
          About the Engineer
        </h2>
        <p className="text-lg text-ink/80 leading-relaxed mb-8">
          {profile.about}
        </p>
        <div className="grid grid-cols-1 gap-6">
          <div className="p-6 bg-cream doodle-border">
            <h4 className="font-display font-bold text-clay mb-4">Education</h4>
            <div className="space-y-6">
              {profile.education.map((edu, i) => (
                <div key={i} className="relative pl-6 border-l-2 border-clay/20">
                  <div className="absolute -left-[7px] top-1 w-3 h-3 bg-clay rounded-full" />
                  <p className="font-bold text-ink">{edu.institution}</p>
                  <p className="text-clay text-sm font-bold">{edu.degree}</p>
                  <p className="text-ink/40 text-xs font-mono">{edu.period}</p>
                  {edu.details && <p className="text-ink/60 text-xs mt-2">{edu.details}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <div className="relative">
        <div className="aspect-square bg-sage/10 rounded-3xl doodle-border p-8 flex items-center justify-center">
          <SkillsOrbit />
        </div>
        <DoodleSticker className="absolute -bottom-8 -right-8 bg-clay text-white">
          <span className="font-display font-bold">Open for Internships!</span>
        </DoodleSticker>
      </div>
    </div>
  </section>
);

const ExperiencePage = ({ profile }: { profile: Profile }) => (
  <section className="py-32 px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-display mb-16 flex items-center gap-4">
        <span className="p-3 bg-sage text-white rounded-2xl doodle-border">02</span>
        Internships & Experience
      </h2>
      <div className="space-y-12">
        {profile.experience.map((exp, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-clay/20"
          >
            <div className="absolute -left-[11px] top-0 w-5 h-5 bg-clay rounded-full border-4 border-ivory" />
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-display text-ink">{exp.role}</h3>
                <p className="text-clay font-bold">{exp.company}</p>
              </div>
              <span className="px-4 py-1 bg-white doodle-border text-sm font-mono mt-2 md:mt-0">
                {exp.period}
              </span>
            </div>
            <p className="text-ink/70 max-w-3xl leading-relaxed">{exp.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Other Activities Section */}
      <div className="mt-24">
        <h2 className="text-3xl font-display mb-12 flex items-center gap-4">
          <span className="p-3 bg-clay text-white rounded-2xl doodle-border">
            <Users size={24} />
          </span>
          Other Activities & Leadership
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.activities.map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-6 bg-white doodle-border hover:bg-ivory transition-colors flex items-start gap-4"
            >
              <div className="mt-1 w-2 h-2 bg-sage rounded-full shrink-0" />
              <p className="text-sm font-medium text-ink/80">{activity}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-display mb-12 flex items-center gap-4">
            <Award className="text-clay" />
            Achievements
          </h2>
          <div className="space-y-4">
            {[
              "Developed multiple Deep Learning and NLP systems using Transformers and BERT.",
              "Built real-world multimodal retrieval system using CLIP.",
              "Experience in building AI-powered applications using modern Deep Learning techniques."
            ].map((ach, i) => (
              <div key={i} className="p-4 bg-white doodle-border flex items-center gap-4">
                <div className="w-2 h-2 bg-clay rounded-full" />
                <span className="text-sm font-medium">{ach}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-display mb-12 flex items-center gap-4">
            <Users className="text-sage" />
            Leadership Highlights
          </h2>
          <div className="space-y-4">
            <div className="p-6 bg-white doodle-border">
              <h4 className="font-bold text-sage mb-2">Technical Lead @ AI Club</h4>
              <p className="text-sm text-ink/60">Mentoring 50+ students in Machine Learning and organizing workshops on Generative AI.</p>
            </div>
            <div className="p-6 bg-white doodle-border">
              <h4 className="font-bold text-sage mb-2">Open Source Contributor</h4>
              <p className="text-sm text-ink/60">Active contributor to various NLP libraries and community-driven AI projects.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProjectsPage = ({ profile }: { profile: Profile }) => (
  <section className="py-32 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-4xl font-display mb-4 flex items-center gap-4">
            <span className="p-3 bg-clay text-white rounded-2xl doodle-border">03</span>
            B.Tech 3rd Year Projects
          </h2>
          <p className="text-ink/60 max-w-md">A collection of research and engineering projects in the field of Artificial Intelligence, developed during my undergraduate studies.</p>
        </div>
        <div className="flex gap-4">
          <DoodleSticker className="bg-white">
            <Search size={20} className="text-clay" />
          </DoodleSticker>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {profile.projects.map((project, i) => (
          <ProjectCard key={i} {...project} />
        ))}
      </div>
    </div>
  </section>
);

const ProjectDetailPage = ({ profile }: { profile: Profile }) => {
  const { id } = useParams();
  const project = profile.projects.find(p => p.id === id);

  if (!project) return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-ivory">
      <h2 className="text-3xl font-display mb-4">Project Not Found</h2>
      <Link to="/projects" className="text-clay font-bold flex items-center gap-2">
        <ArrowLeft size={20} /> Back to Projects
      </Link>
    </div>
  );

  return (
    <section className="py-32 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <Link to="/projects" className="text-clay font-bold flex items-center gap-2 mb-12 hover:-translate-x-2 transition-transform">
          <ArrowLeft size={20} /> Back to Projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white doodle-border p-8 sm:p-12 shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-8">
            <div>
              <span className="px-3 py-1 bg-clay/10 text-clay font-mono text-xs font-bold rounded-full uppercase tracking-widest mb-4 inline-block">
                {project.category}
              </span>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-ink leading-tight">
                {project.title}
              </h1>
            </div>
            {project.github && (
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-ink text-white font-display font-bold rounded-xl hover:scale-105 transition-transform doodle-border"
              >
                <Github size={20} /> GitHub
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <h3 className="text-xl font-display font-bold text-clay mb-4 flex items-center gap-2">
                <FileText size={20} /> Description
              </h3>
              <p className="text-lg text-ink/70 leading-relaxed mb-8">
                {project.description}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-display font-bold text-sage mb-4 flex items-center gap-2">
                <Settings size={20} /> Tools & Tech
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 bg-sage/10 text-sage text-sm font-mono font-bold rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ContactPage = ({ profile }: { profile: Profile }) => (
  <section className="py-32 px-6">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-5xl font-display mb-8">Let's Build the Future</h2>
      <p className="text-xl text-ink/60 mb-12">I'm always open to discussing AI research, development opportunities, or just a friendly chat about the future of technology.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
        <a href={`mailto:${profile.contact.email}`} className="p-8 bg-white doodle-border hover:scale-105 transition-transform">
          <Mail size={32} className="mx-auto mb-4 text-clay" />
          <p className="font-bold">Email</p>
          <p className="text-xs text-ink/60 truncate">{profile.contact.email}</p>
        </a>
        <a href={`tel:${profile.contact.phone}`} className="p-8 bg-white doodle-border hover:scale-105 transition-transform">
          <Phone size={32} className="mx-auto mb-4 text-sage" />
          <p className="font-bold">Phone</p>
          <p className="text-xs text-ink/60">{profile.contact.phone}</p>
        </a>
        <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-8 bg-white doodle-border hover:scale-105 transition-transform">
          <Linkedin size={32} className="mx-auto mb-4 text-clay" />
          <p className="font-bold">LinkedIn</p>
          <p className="text-xs text-ink/60">Connect with me</p>
        </a>
      </div>

      <div className="pt-12 border-t border-ink/10 flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="text-sm text-ink/40 font-mono">© 2026 Kandukuri Eekshith Sai. Built with AI & Passion.</p>
        <div className="flex gap-6">
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className="text-ink/40 hover:text-clay transition-colors"><Github size={20} /></a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink/40 hover:text-clay transition-colors"><Linkedin size={20} /></a>
        </div>
      </div>
    </div>
  </section>
);

const ResumePage = ({ profile }: { profile: Profile }) => (
  <section className="py-32 px-6 bg-white min-h-screen">
    <div className="max-w-4xl mx-auto p-8 shadow-2xl doodle-border bg-white">
      <div className="flex justify-between items-start border-b-2 border-clay pb-6 mb-8">
        <div>
          <h1 className="text-4xl font-display font-black text-ink mb-2 uppercase tracking-tighter">
            {profile.name}
          </h1>
          <p className="text-clay font-bold">{profile.subheadline}</p>
        </div>
        <div className="text-right text-sm font-mono text-ink/60">
          <p>{profile.contact.email}</p>
          <p>{profile.contact.phone}</p>
          <p>India</p>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-display font-bold text-clay border-b border-clay/20 mb-4 uppercase tracking-widest">Profile</h2>
          <p className="text-sm text-ink/80 leading-relaxed">{profile.about}</p>
        </div>

        <div>
          <h2 className="text-xl font-display font-bold text-clay border-b border-clay/20 mb-4 uppercase tracking-widest">Education</h2>
          <div className="space-y-4">
            {profile.education.map((edu, i) => (
              <div key={i}>
                <div className="flex justify-between font-bold text-sm">
                  <span>{edu.institution}</span>
                  <span className="text-ink/40">{edu.period}</span>
                </div>
                <p className="text-clay text-xs font-bold">{edu.degree}</p>
                {edu.details && <p className="text-xs text-ink/60 mt-1">{edu.details}</p>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-display font-bold text-clay border-b border-clay/20 mb-4 uppercase tracking-widest">Experience</h2>
          <div className="space-y-6">
            {profile.experience.map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between font-bold text-sm">
                  <span>{exp.role} — {exp.company}</span>
                  <span className="text-ink/40">{exp.period}</span>
                </div>
                <p className="text-xs text-ink/70 mt-1 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-display font-bold text-clay border-b border-clay/20 mb-4 uppercase tracking-widest">Projects</h2>
          <div className="space-y-6">
            {profile.projects.slice(0, 3).map((project, i) => (
              <div key={i}>
                <div className="flex justify-between font-bold text-sm">
                  <span>{project.title}</span>
                </div>
                <p className="text-clay text-xs font-mono mb-1">{project.tech.join(", ")}</p>
                <p className="text-xs text-ink/70 leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-display font-bold text-clay border-b border-clay/20 mb-4 uppercase tracking-widest">Technical Skills</h2>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p><span className="font-bold">Programming:</span> {profile.skills.programming.join(", ")}</p>
              <p><span className="font-bold">AI / ML Frameworks:</span> {profile.skills.ai.join(", ")}</p>
            </div>
            <div>
              <p><span className="font-bold">AI Domains:</span> {profile.skills.domains.join(", ")}</p>
              <p><span className="font-bold">Tools:</span> {profile.skills.tools.join(", ")}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-ink/10 text-center">
        <button 
          onClick={() => window.print()} 
          className="px-6 py-2 bg-clay text-white font-display font-bold rounded-full shadow-lg hover:scale-105 transition-transform doodle-border no-print"
        >
          Download PDF / Print
        </button>
      </div>
    </div>
  </section>
);

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
  fetch("/profile.json")
    .then(res => res.json())
    .then(data => setProfile(data))
    .catch(err => console.error("Error loading profile:", err));
}, []);

  if (!profile) return (
    <div className="h-screen w-screen flex items-center justify-center bg-ivory">
      <div className="animate-pulse text-clay font-display text-2xl">Initializing Lab...</div>
    </div>
  );

  return (
    <Router>
      <div className="relative min-h-screen overflow-x-hidden">
        <NeuralNetworkBackground />
        <JarvisAssistant />
        <Navbar />

        {/* Floating Stickers */}
        <div className="fixed top-24 left-8 z-40 hidden lg:block space-y-6 no-print">
          <DoodleSticker onClick={() => window.open(profile.contact.github, "_blank")}>
            <Github className="text-clay" />
          </DoodleSticker>
          <DoodleSticker delay={0.2} onClick={() => window.open(profile.contact.linkedin, "_blank")}>
            <Linkedin className="text-sage" />
          </DoodleSticker>
          <DoodleSticker delay={0.4} onClick={() => window.location.href = `mailto:${profile.contact.email}`}>
            <Mail className="text-clay" />
          </DoodleSticker>
          <DoodleSticker delay={0.6} onClick={() => window.open("/resume", "_blank")}>
            <div className="flex flex-col items-center">
              <FileText className="text-sage" />
              <span className="text-[8px] font-bold mt-1">RESUME</span>
            </div>
          </DoodleSticker>
        </div>

        <main>
          <Routes>
            <Route path="/" element={<HomePage profile={profile} />} />
            <Route path="/about" element={<AboutPage profile={profile} />} />
            <Route path="/experience" element={<ExperiencePage profile={profile} />} />
            <Route path="/projects" element={<ProjectsPage profile={profile} />} />
            <Route path="/projects/:id" element={<ProjectDetailPage profile={profile} />} />
            <Route path="/contact" element={<ContactPage profile={profile} />} />
            <Route path="/resume" element={<ResumePage profile={profile} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

