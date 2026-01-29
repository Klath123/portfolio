// Home.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Instagram, 
  Code2, 
  ExternalLink,
  MapPin,
  School,
  Calendar,
  Sparkles,
  Trophy,
  Award,
  Target,
  Brain,
  Code,
  Database,
  Server,
  GitBranch,
  Cpu,
  Users
} from "lucide-react";
import Navbar from "./Navbar";

// All data in constants
const hero = {
  title: "Hi, I'm Shubham Verma 👋",
  subtitle: "Software Developer • Competitive Programmer",
  tagline: "I build scalable digital products, explore other tech related ecosystems, and solve complex problems through code.",
  punchline: "solve problems, create solutions.",
};

const about = {
  intro: "Hi, I'm Shubham Verma, an Information Science Engineering student at Dayananda Sagar College of Engineering, a passionate problem solver, and an aspiring full-stack. I love building impactful tech solutions—from scalable backend systems to interactive frontends.",
};

const myJourney = {
  education: "My journey started in Ranchi, where I studied at Delhi Public School (Class 10 – 78%) and St. Francis School (Class 12 – 92%).",
  jee: "During my JEE preparation at Brothers Academy, I secured a 96 %tile and that drive for constant improvement still defines me today.",
};

const myTechStack = {
  cp: "I actively participate in competitive programming using Java and currently work on improving my rating.",
  stack: "My technical stack includes Java, Python, JavaScript, React + Vite, Node.js, MongoDB, and fastAPI.",
};

const skills = {
  languages: [
    { name: "Java (Competitive Programming)", icon: <Code className="w-4 h-4" /> },
    { name: "JavaScript, TypeScript", icon: <Code className="w-4 h-4" /> },
    { name: "Python", icon: <Code className="w-4 h-4" /> },
  ],
  frontend: [
    { name: "React + Vite", icon: <Cpu className="w-4 h-4" /> },
    { name: "Tailwind CSS", icon: <Cpu className="w-4 h-4" /> },
    { name: "ShadCN UI", icon: <Cpu className="w-4 h-4" /> },
  ],
  backend: [
    { name: "Node.js + Express", icon: <Server className="w-4 h-4" /> },
    { name: "MongoDB", icon: <Database className="w-4 h-4" /> },
    { name: "Firebase Auth", icon: <Server className="w-4 h-4" /> },
    { name: "jwt tokens", icon: <Server className="w-4 h-4" /> },
    { name: "REST APIs", icon: <Server className="w-4 h-4" /> },
    { name: "FastAPI (Learning)", icon: <Server className="w-4 h-4" /> },
  ],
  tools: [
    { name: "Git & GitHub", icon: <GitBranch className="w-4 h-4" /> },
    { name: "VS Code", icon: <GitBranch className="w-4 h-4" /> },
    { name: "Postman", icon: <GitBranch className="w-4 h-4" /> },
  ],
  other: [
    { name: "Data Structures & Algorithms", icon: <Brain className="w-4 h-4" /> },
    { name: "Problem Solving", icon: <Brain className="w-4 h-4" /> },
    { name: "UI/UX understanding", icon: <Brain className="w-4 h-4" /> },
  ],
};

const projects = [
  {
    emoji: "🧠",
    title: "Achievement Hub – Hackathon Achievement Management Platform",
    description: "Developed responsive dashboards with AI-verification and real-time data tracking for competitive programming performance.",
    tech: ["React", "Tailwind CSS", "FastAPI", "MongoDB"],
    features: [
      "Led frontend development with role-based dashboards (Student, Recruiter, Admin)",
      "Built reusable UI components for certificate upload and AI verification",
      "Implemented real-time competitive programming stats visualization",
    ],
    role: "Frontend Developer",
    github: "https://github.com/swaraj-shubh/AchieveHub",
    image: "./../../achievehub.jpg"
  },
  {
    emoji: "📄",
    title: "AI Answer Sheet Evaluator – Multi-Agent Evaluation System",
    description: "Built a frontend for AI-powered answer sheet evaluation using multi-agent workflow and real-time analytics.",
    tech: ["React", "Tailwind CSS", "FastAPI", "MongoDB"],
    features: [
      "Developed frontend for AI evaluation pipeline with agent-based workflow",
      "Interactive UI for teachers to upload exams & analyze AI-generated results",
      "Animated agent playground showcasing OCR, scoring, and analytics",
    ],
    role: "Frontend Developer",
    github: "https://github.com/swaraj-shubh/void",
    image: "./../../sangamai.jpg"
  },
  {
    emoji: "📓",
    title: "Notebook – Full-Stack Note Organization App",
    description: "Full-stack FastAPI-based app featuring real-time validation and nested MongoDB CRUD architecture.",
    tech: ["FastAPI", "React", "MongoDB", "Docker"],
    features: [
      "Embedded document architecture for note management",
      "FastAPI backend with nested models & validation",
      "Responsive React UI with live form validation",
    ],
    role: "Full-stack Developer",
    github: "https://github.com/swaraj-shubh/notebook",
    image: "./../../notebook.jpg"
  },
  {
    emoji: "🍽️",
    title: "SecondServe – Restaurant Food Redistribution Platform",
    description: "Hackathon platform connecting restaurants with NGOs to donate or sell surplus food using role-based login and geolocation tracking.",
    tech: ["MERN Stack", "JWT Auth", "Cloudinary", "Geolocation API"],
    features: [
      "Secure role-based login for NGOs and restaurants",
      "Node.js + Express backend with JWT authentication",
      "Interactive React UI with live food listings and maps",
      "Cloudinary storage for image-based food listings",
    ],
    role: "Full-stack Developer",
    github: "https://github.com/swaraj-shubh/miniproject",
    image: "./../../secondserve.jpg"
  },
  {
    emoji: "🌍",
    title: "CarbonCred – Carbon Credit Trading Platform (Blockchain)",
    description: "Blockchain-enabled marketplace for carbon emission tracking, token allocation, and simulated on-chain trading.",
    tech: ["React", "ShadCN/UI", "MongoDB", "Solidity (Planned)"],
    features: [
      "Company registration & credit allocation based on size",
      "Emission tracking with database-based token burn system",
      "Roadmap for full smart contract integration soon",
    ],
    role: "Full-stack Developer",
    github: "https://github.com/swaraj-shubh/carbon-cred",
    image: "./../../carboncred.jpg"
  },
];

const experience = {
  hackathonWins: [
    "🏆 Udaya 1.0 – DSCE (Organized by CS Design): Winner for building an innovative full-stack solution under time pressure.",
    "🏆 CodeOfHonour 2.0 – PES University: Winner with a strong, scalable project delivered with clean execution.",
  ],
  activities: [
    "👨‍💻 Tech Club Member — Genesis (DSCE)",
    "Organizing department-level events",
    "Helping juniors with DSA + development",
    "Collaborating on projects and learning sessions",
    "Actively participated in CTF, CP competitions and hackathons.",
  ],
  competitiveProgramming: [
    "Codeforces Rating: 980",
    "Codechef Rating: 1404",
    "Languages: Java",
    "Regular practice of advanced DSA, greedy, DP, graphs, recursion, etc.",
    "Active on Codeforces, Codechef",
  ],
  achievements: [
    "🏆 Winner of Udaya 1.0 Hackathon – DSCE",
    "🏆 Winner of CodeOfHonour 2.0 – PES University",
    "6th Place - PhaseShift CTF at BMS College of Engineering",
    "Top 6 Finalist - void-v1 at VIT Chennai",
    "🎓 96 Percentile in JEE Mains",
    "👨‍💻 Multiple major projects across web and other domains",
  ],
};

const info = {
  insta: "https://www.instagram.com/_shubh_.am",
  linkedIn: "https://www.linkedin.com/in/shubham-verma-a7804323a/",
  github: "https://github.com/swaraj-shubh",
  codeforce: "https://codeforces.com/profile/swaraj0",
  codechef: "https://www.codechef.com/users/swaraj0",
  email: "mailto:shubhh.ab@gmail.com",
};

const navItems = ["about", "skills", "projects", "experience", "contact"];
const socialLinks = [
  { icon: Github, href: info.github, label: "GitHub" },
  { icon: Linkedin, href: info.linkedIn, label: "LinkedIn" },
  { icon: Mail, href: info.email, label: "Email" },
  { icon: Instagram, href: info.insta, label: "Instagram" },
  { icon: Code2, href: info.codeforce, label: "Codeforces" },
  { icon: Code2, href: info.codechef, label: "CodeChef" },
];

export default function Home() {
  const [repos, setRepos] = useState([]);
  const [activeSkillCategory, setActiveSkillCategory] = useState("languages");
  
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" }); // 'success', 'error', ''

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus({ type: "", message: "" });

    // Send email using EmailJS
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,    // From your .env
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,   // From your .env
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: "sh****@gmail.com", // Your email from the template
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY      // From your .env
    )
    .then((result) => {
      console.log('SUCCESS!', result.text);
      setStatus({ type: 'success', message: 'Message sent successfully!' });
      setFormData({ name: "", email: "", message: "" }); // Reset form
    }, (error) => {
      console.log('FAILED...', error.text);
      setStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
    })
    .finally(() => {
      setIsSending(false);
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    fetch("https://api.github.com/users/swaraj-shubh/repos?per_page=100")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (repo) => !repo.fork && !repo.private
        );
        setRepos(filtered.slice(0, 12));
      })
      .catch((err) => console.error(err));
  }, []);

  // Random image for hero section from the 5 images
  const heroImages = [
    "./../../me1.jpeg",
    "./../../me2.jpeg",
    "./../../me3.jpeg",
    "./../../me4.jpeg",
    "./../../me5.jpeg"
  ];
  const randomHeroImage = heroImages[Math.floor(Math.random() * heroImages.length)];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar navItems={navItems} socialLinks={socialLinks} />

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between min-h-screen pt-20 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-full mb-6 border border-green-500/20"
          >
            <Sparkles className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400">{hero.subtitle}</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {hero.title.split("👋")[0]}<span className="text-green-400">👋</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-8 max-w-2xl leading-relaxed">
            {hero.tagline} <span className="text-lime-400">{hero.punchline}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>Bangalore, India</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <School className="w-4 h-4" />
              <span>Dayanand Sagar College of Engineering</span>
            </div>
          </div>

          <div className="flex gap-4 flex-wrap">
            <Button asChild className="bg-green-600 hover:bg-green-700 rounded-full px-8 py-6 text-lg">
              <a href="#projects">
                View My Work <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-gray-600 text-gray-300 hover:text-white rounded-full px-8 py-6 text-lg"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-8 justify-center md:justify-start">
            {socialLinks.slice(0, 4).map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="p-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all hover:scale-110 hover:shadow-lg hover:shadow-green-500/20"
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex-1 flex justify-center mt-12 md:mt-0"
        >
          <div className="relative">
            <motion.div
              whileHover={{ rotate: 2 }}
              className="w-80 h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden border-2 border-green-500/20 shadow-2xl shadow-green-500/20"
            >
              <img
                src="./../../me0.jpeg"
                alt="Shubham Verma"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute -inset-4 bg-gradient-to-r from-green-500 to-purple-500 rounded-2xl blur-xl opacity-20 -z-10"></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">
            About <span className="text-green-400">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl overflow-hidden shadow-2xl shadow-green-500/10"
              >
                <img
                  src="./../../work.jpeg"
                  alt="Coding Setup"
                  className="w-full h-auto"
                />
              </motion.div>
              <div className="absolute -inset-4 bg-gradient-to-br from-green-500 to-purple-500 rounded-2xl blur-xl opacity-20 -z-10"></div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                {about.intro}
              </p>
              
              <div className="space-y-4">
                <p className="text-gray-300">{myJourney.education}</p>
                <p className="text-gray-300">{myJourney.jee}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 p-4 bg-gray-800/50 rounded-xl">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <Code2 className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold">10+</p>
                    <p className="text-sm text-gray-400">Projects</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-gray-800/50 rounded-xl">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <Calendar className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold">1.5+ Years</p>
                    <p className="text-sm text-gray-400">Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 md:px-20 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">
            My <span className="text-green-400">Tech Stack</span>
          </h2>

          <div className="mb-12">
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {Object.keys(skills).map((category) => (
                <Button
                  key={category}
                  variant={activeSkillCategory === category ? "default" : "outline"}
                  onClick={() => setActiveSkillCategory(category)}
                  className="capitalize rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>

            <motion.div
              key={activeSkillCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {skills[activeSkillCategory].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-green-500/50 transition-all"
                >
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    {skill.icon}
                  </div>
                  <span className="text-gray-300 font-medium">{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-8 text-center text-green-400">
              Competitive Programming
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-gray-800/30 p-6 rounded-2xl border border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-green-400" />
                  <h4 className="text-xl font-semibold">Current Focus</h4>
                </div>
                <p className="text-gray-300">{myTechStack.cp}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="bg-gray-800/30 p-6 rounded-2xl border border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="w-6 h-6 text-green-400" />
                  <h4 className="text-xl font-semibold">Stack</h4>
                </div>
                <p className="text-gray-300">{myTechStack.stack}</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">
            Featured <span className="text-green-400">Projects</span>
          </h2>

          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="bg-gray-800/30 border border-gray-700 hover:border-green-500/50 transition-all duration-300 rounded-2xl overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative">
                      <div className="h-48 md:h-full overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="absolute top-4 left-4 text-3xl">
                        {project.emoji}
                      </div>
                    </div>
                    <div className="md:w-2/3 p-6">
                      <CardHeader className="p-0 mb-4">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-xl text-white group-hover:text-green-400 transition-colors">
                            {project.title}
                          </CardTitle>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            <ExternalLink className="w-4 h-4 text-gray-400 hover:text-white" />
                          </a>
                        </div>
                        <div className="flex gap-2 mt-2">
                          {project.tech.map((tech, i) => (
                            <Badge key={i} variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardHeader>
                      <CardContent className="p-0 space-y-4">
                        <p className="text-gray-300">{project.description}</p>
                        <div>
                          <p className="text-sm text-gray-400 mb-2">Key Features:</p>
                          <ul className="space-y-1">
                            {project.features.map((feature, i) => (
                              <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                                <span className="text-green-400 mt-1">•</span>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-4 border-t border-gray-700">
                          <span className="text-green-400 font-medium">{project.role}</span>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 md:px-20 bg-gray-900/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">
            Experience & <span className="text-green-400">Achievements</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Hackathon Wins */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="w-8 h-8 text-yellow-400" />
                <h3 className="text-2xl font-bold">Hackathon Wins</h3>
              </div>
              {experience.hackathonWins.map((win, index) => (
                <div key={index} className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                  <p className="text-gray-300">{win}</p>
                </div>
              ))}
            </motion.div>

            {/* Activities */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-8 h-8 text-blue-400" />
                <h3 className="text-2xl font-bold">Activities</h3>
              </div>
              {experience.activities.map((activity, index) => (
                <div key={index} className="p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                  <p className="text-gray-300">{activity}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Competitive Programming */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-8 h-8 text-purple-400" />
              <h3 className="text-2xl font-bold">Competitive Programming</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {experience.competitiveProgramming.map((cp, index) => (
                <div key={index} className="p-4 bg-gray-800/50 rounded-xl border border-gray-700 text-center">
                  <p className="text-gray-300">{cp}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-green-400" />
              <h3 className="text-2xl font-bold">Achievements</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {experience.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl border border-gray-700"
                >
                  <p className="text-gray-300">{achievement}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* GitHub Projects */}
      <section className="py-20 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl font-bold mb-12 text-center">
            GitHub <span className="text-green-400">Repositories</span>
          </h2>

          {repos.length === 0 ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
              <p className="text-gray-400">Loading repositories...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((repo, index) => (
                <motion.div
                  key={repo.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="bg-gray-800/30 border-gray-700 hover:border-green-500/30 transition-all duration-300 rounded-2xl h-full group hover:shadow-2xl hover:shadow-green-500/10">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between text-lg">
                        <span className="text-white group-hover:text-green-400 transition-colors truncate">
                          {repo.name}
                        </span>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 hover:bg-gray-700 rounded-lg transition-colors flex-shrink-0"
                        >
                          <ExternalLink className="w-4 h-4 text-gray-400 hover:text-white" />
                        </a>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                        {repo.description || "No description provided."}
                      </p>
                      <div className="flex justify-between items-center text-gray-500 text-xs">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            ★ {repo.stargazers_count}
                          </span>
                          <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                            {repo.language || "N/A"}
                          </Badge>
                        </div>
                        <span className="text-gray-400 text-xs">
                          {repo.size} KB
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 md:px-20 bg-gray-900/40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Get In <span className="text-green-400">Touch</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Have a project idea, want to collaborate, or just want to say hi?
            Let's connect and build something amazing together!
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className={`flex flex-col items-center gap-3 p-6 bg-gray-800/50 rounded-2xl transition-all group`}
              >
                <div className="p-3 bg-gray-700 rounded-xl group-hover:bg-gray-600 transition-colors">
                  <social.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">{social.label}</span>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-gray-900/50 border border-green-500/20 rounded-2xl p-8"
          >
            <p className="text-gray-300 mb-4">
              Currently available for new opportunities and collaborations
            </p>
            <Button asChild className="bg-green-600 hover:bg-green-700 rounded-full px-8">
              <a href={info.email}>Start a Conversation</a>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-gray-800">
        <div className="container mx-auto px-6">
          <p className="text-gray-500">
            © {new Date().getFullYear()} Shubham Verma. Crafted with passion and React.
          </p>
        </div>
      </footer>
    </div>
  );
}