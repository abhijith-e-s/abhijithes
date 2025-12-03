import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Ruler, 
  Cpu, 
  PenTool, 
  Award,
  ExternalLink,
  Menu,
  X,
  FileText,
  Layers,
  Image as ImageIcon,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  Download,
  Globe,
  Languages,
  Construction,
  Users,
  Quote,
  Zap,
  Target,
  CheckCircle2,
  BookOpen,
  Camera,
  Heart,
  Music,
  Trees,
  Video
} from "lucide-react";

// --- DATA ---
const PERSONAL_DETAILS = {
  name: "Abhijith E S",
  title: "Civil Engineer | Designer | Tech Enthusiast",
  location: "Pathanamthitta, Kerala, India",
  phone: "+91 9061290779",
  email: "abhijitherinjelilsuresh@gmail.com",
  linkedin: "https://www.linkedin.com/in/abhijithes",
  summary: "Passionate Civil Engineer and Designer dedicated to continuous learning and professional growth. I am a self-educated professional who is always eager to help others and learn new things. With strong leadership qualities demonstrated as a school leader and in collegiate positions, I combine technical civil engineering expertise with digital proficiency.",
  about: "I am a creative and analytical thinker always looking for ways to improve processes. Beyond my B.Tech in Civil Engineering, I have cultivated a diverse skillset ranging from Adobe Creative Suite to Python and Cloud Computing. I pride myself on having a good vocabulary in English with strong speaking and writing skills, alongside effective time management and competitive strategy implementation. My journey involves a unique blend of core engineering, design aesthetics, and community leadership.",
  career_objective: "To secure a responsible career opportunity to fully utilize my training and skills, while making a significant contribution to the success of the company.",
  image: "https://drive.google.com/thumbnail?id=1N6KzZftoRdHChFe0OjSXBXK1x-CWMrds&sz=w1000"
};

const EDUCATION = [
  {
    degree: "B.Tech in Civil Engineering",
    institution: "St. Joseph's College of Engineering and Technology, Palai",
    university: "APJ Abdul Kalam Technological University",
    year: "2019 - 2023",
    desc: "Focused on structural analysis, construction management, and sustainable design. Active participant in ASCE and various technical workshops."
  },
  {
    degree: "B.Tech Minor in Industrial Engineering",
    institution: "St. Joseph's College of Engineering and Technology, Palai",
    university: "APJ Abdul Kalam Technological University",
    year: "2019 - 2023",
    desc: "Gained specialized knowledge in operations optimization, project management, and industrial systems analysis."
  },
  {
    degree: "Senior Secondary (XII)",
    institution: "Amrita Vidyalayam, Pathanamthitta",
    board: "CBSE",
    year: "2017 - 2019",
    desc: "Served as School Head Boy (2018-2019), leading the student council and organizing major school events."
  }
];

const EXPERIENCE = [
  {
    company: "Liva Kitchens And Interiors",
    roles: [
      { 
        title: "Head of Design Department", 
        dates: "Sep 2024 - Present",
        desc: "Spearheading the design department, overseeing project lifecycles from conceptualization to execution. Ensuring design precision using AutoCAD and SketchUp while managing client requirements and delivering custom interior solutions." 
      },
      { 
        title: "Team Lead", 
        dates: "Apr 2024 - Sep 2024",
        desc: "Led a team of designers, managed project schedules, and coordinated effectively between clients and the technical team to ensure timely delivery of projects."
      },
      { 
        title: "Design Engineer", 
        dates: "Aug 2023 - May 2024",
        desc: "Created detailed 2D/3D models and construction drawings. Optimized layouts for functionality and aesthetics, and collaborated with site engineers for accurate implementation."
      }
    ],
    location: "Palakkad, Kerala",
    type: "job"
  },
  {
    company: "GTech µLearn",
    roles: [
      { title: "Fellow", dates: "Jan 2023 - Oct 2023", desc: "Managed community programs and initiated new events to foster peer learning. Mentored students in various tech and non-tech domains." },
      { title: "People Management Intern", dates: "Jan 2022 - Jan 2023", desc: "Supported the upbringing of the community, handling student engagement, onboarding, and coordination of large-scale meetups." },
      { title: "YIP Program Coordinator", dates: "Jan 2022 - April 2022", desc: "Planned and facilitated the smooth functioning of Young Innovators Programme (YIP) 2021 conducted by KDISC." }
    ],
    location: "Kerala",
    type: "internship"
  }
];

const LEADERSHIP = [
  {
    title: "College Placement Committee Head",
    org: "SJCET Palai",
    dates: "Jul 2022 - Jul 2023",
    desc: "Managed and handled placement related activities in the college. Acted as a bridge between the corporate world and the student community."
  },
  {
    title: "Chief Finance Officer",
    org: "IEDC SJCET",
    dates: "Jun 2022 - Jul 2023",
    desc: "Managed and handled all financials of IEDC SJCET. Oversaw budget allocation for innovation projects and startup initiatives."
  },
  {
    title: "President",
    org: "ASCE SJCET",
    dates: "Jul 2022 - Oct 2022",
    desc: "Conducted online and offline technical & soft-skills training. Revitalized the student chapter of ASCE with new workshops."
  },
  {
    title: "NSS ExCom Chair",
    org: "National Service Scheme",
    dates: "Jun 2021 - Jun 2022",
    desc: "Conducted online and offline social programs. Led a team of volunteers in community service and social awareness campaigns."
  },
  {
    title: "Master Trainer",
    org: "Sannadhasena",
    dates: "Jan 2021 - Jan 2022",
    desc: "Organised and trained students to join the Sannadhasena, a Kerala government disaster relief initiative."
  },
  {
    title: "Learn Student Ambassador",
    org: "Microsoft",
    dates: "Jan 2021 - May 2024",
    desc: "Engaged in community activities, gained new knowledge in Azure and cloud computing, and passed experiences on to peers."
  },
  {
    title: "Campus Ambassador",
    org: "cvDragon",
    dates: "Sep 2020 - Nov 2020",
    desc: "Promoted the platform within the campus and facilitated student registrations for resume building tools."
  }
];

const CO_CURRICULAR = [
  { name: "Nature Club", icon: Trees, desc: "Active member participating in environmental awareness and planting drives." },
  { name: "Media Club", icon: Video, desc: "Contributed to campus media coverage and content creation." },
  { name: "Ayudh", icon: Heart, desc: "Volunteered for youth empowerment and social service initiatives." },
  { name: "µLearn", icon: Users, desc: "Engaged in peer-to-peer learning and community building." }
];

const SKILLS = {
  engineering: [
    "AutoCAD (1yr+)", "Fusion360", "Bluebeam Revu", "Sketchup (1yr+)", "Lumion", "Construction Drawings", "BIM Foundations", "Project Management", "Cost Management"
  ],
  creative: [
    "Adobe Photoshop (2yrs+)", "Adobe Illustrator", "Adobe Premiere Pro", "Adobe Lightroom", "Figma", "Design Thinking", "Photography"
  ],
  soft: [
    "Leadership", "Event Management", "Public Speaking", "Time Management", "Competitive Strategies", "Team Coordination", "Problem Solving", "Negotiation"
  ],
  tech: [
    "Google Cloud Platform", "Microsoft Azure", "Ethical Hacking", "Linux", "Windows", "Java", "C++", "Microsoft Office", "Notion", "Digital Marketing"
  ],
  languages: [
    { name: "Malayalam", level: "Professional", percent: 95 },
    { name: "English", level: "Professional", percent: 90 },
    { name: "Tamil", level: "Elementary", percent: 40 },
    { name: "Hindi", level: "Elementary", percent: 40 }
  ]
};

const PROJECTS = [
  {
    title: "Analytical Modelling Of Leachate Percolation Prevention System",
    category: "Academic",
    details: "Developed an analytical model to prevent leachate percolation in waste management systems.",
    scope: "Design of a mathematical framework to predict fluid migration through landfill liners under varying environmental conditions.",
    challenges: "Calibrating the model with inconsistent soil porosity data and accounting for extreme rainfall events in the simulation.",
    outcomes: "Established a robust theoretical prevention protocol that was praised for its accuracy and adopted for further research by the department faculty.",
    tags: ["Analysis", "Environment", "Modelling", "Civil Eng"]
  },
  {
    title: "Toll-Booth Optimisation",
    category: "Simulation",
    details: "Utilized software simulation modelling to optimize toll-booth operations and traffic flow.",
    scope: "Simulation of 24-hour traffic cycles at high-density toll plazas to identify bottlenecks and service latency.",
    challenges: "Modelling unpredictable driver behavior and stochastic arrival rates during peak hours.",
    outcomes: "Proposed a staggered lane layout that reduced theoretical queue wait times by 15% and improved vehicle throughput efficiency.",
    tags: ["Simulation", "Traffic Eng", "Optimization"]
  },
  {
    title: "Convent Beach Bridge Analysis",
    category: "Industrial Visit",
    details: "Mathematical analysis of structural integrity comparing field data with design specs.",
    scope: "On-site structural audit and collection of sectional details to verify load-bearing capacities against original blueprints.",
    challenges: "Accessing under-deck components for measurement and accounting for environmental wear-and-tear in calculations.",
    outcomes: "Verified that the safety factors were within permissible limits and gained practical insight into bridge maintenance protocols.",
    tags: ["Structure Analysis", "Field Study"]
  }
];

const DOCUMENTS = [
  { 
    title: "Resume (PDF)", 
    type: "Resume", 
    provider: "Personal",
    link: "https://media.licdn.com/dms/document/media/v2/D561FAQGrrgGgoGNTpQ/feedshare-document-url-metadata-scrapper-pdf/feedshare-document-url-metadata-scrapper-pdf/0/1663739145357?e=1765116000&v=beta&t=n5mx0m5M0yr-awJ_j5xLUFGlF12xg21viB2m-CxovlU" 
  },
  { 
    title: "AutoCAD 2024 Essential Training", 
    type: "Certificate", 
    provider: "LinkedIn",
    link: "https://www.linkedin.com/learning/certificates/bef5c2850d97067fa7d494977411fd12362cca1879fcabd915eeaa1ceb5e1229" 
  },
  { 
    title: "BIM Foundations", 
    type: "Certificate", 
    provider: "LinkedIn",
    link: "https://www.linkedin.com/learning/certificates/1a99bb9ca6c82b5a6e8b69ded1057855fbb583c66a7b20f82b1f22af3c79178a" 
  },
  { 
    title: "Lumion Essential Training", 
    type: "Certificate", 
    provider: "LinkedIn",
    link: "https://www.linkedin.com/learning/certificates/d3dc15c81599a0357084529cacadd4a82b56526a88cbb1064eeb025781965ffb" 
  },
  { 
    title: "Construction Management: Drawings", 
    type: "Certificate", 
    provider: "LinkedIn",
    link: "https://www.linkedin.com/learning/certificates/05482baebc6a346d9fbd20f45cf483f65d6f6b1d19d4d68614d81a9707d7bf52" 
  },
  { 
    title: "Geospatial Application for Disaster Risk", 
    type: "Certificate", 
    provider: "ISRO",
    link: "https://drive.google.com/folderview?id=11n-NXN77bptxZMt_6n6RfFUh-PArlZDs" 
  },
  { 
    title: "Air Pollution and Control", 
    type: "Certificate", 
    provider: "NPTEL",
    link: "https://drive.google.com/file/d/13MhWoa2BLckppiYbolPGD7Mw95AAOc7f/view?usp=sharing" 
  },
  { 
    title: "Fundamentals of Digital Marketing", 
    type: "Certificate", 
    provider: "Google",
    link: "https://drive.google.com/file/d/1Dm_YKWFnYLXnzDTNl3drOgNUPkfRbyeN/view?usp=drivesdk" 
  },
  { 
    title: "Google Cloud Ready Facilitator", 
    type: "Badge", 
    provider: "Google Cloud",
    link: "https://www.cloudskillsboost.google/public_profiles/3dac2a23-1d3d-415a-b013-15789ce4ba47/badges/377401" 
  },
  { 
    title: "Cloud Engineering Skill Badge", 
    type: "Badge", 
    provider: "Google Cloud",
    link: "https://www.cloudskillsboost.google/public_profiles/3dac2a23-1d3d-415a-b013-15789ce4ba47/badges/326848" 
  },
  { 
    title: "BigQuery Basics for Data Analysts", 
    type: "Badge", 
    provider: "Google Cloud",
    link: "https://www.cloudskillsboost.google/public_profiles/3dac2a23-1d3d-415a-b013-15789ce4ba47/badges/341646" 
  },
  { 
    title: "Ethical Hacking: Introduction", 
    type: "Certificate", 
    provider: "LinkedIn",
    link: "https://www.linkedin.com/learning/certificates/ad3a52a6ba2f1ec3595b956add9f7025550b41aaf9a6ed781f47c0e8b4dfae97" 
  },
  {
    title: "Goal Setting: OKRs",
    type: "Certificate",
    provider: "LinkedIn",
    link: "https://www.linkedin.com/learning/certificates/d45302fdf6e13b42370eb561003ce4e26bce49aab2fbb8452bfa35b07ef203ee"
  },
  {
    title: "Project Management Foundations",
    type: "Certificate",
    provider: "LinkedIn",
    link: "https://www.linkedin.com/learning/certificates/3db0949c62f4b94ebf7292d2bea27fe40add3a525715bc931cfc5ddb0846bdae"
  }
];

const GALLERY_IMAGES = [
  "https://media.licdn.com/dms/image/v2/C5622AQE59_vV7z8LWw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1674481420325?e=1766016000&v=beta&t=ZspvTjwmm0rAHdz9zwyaWN6YCgL3a82umm2Fxai8moQ",
  "https://media.licdn.com/dms/image/v2/C4D22AQHZ_-rLylCVIg/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1657044516190?e=1766016000&v=beta&t=6Hi7XA5vQGTozf4eSlzwqsXL0scMTcS8O0rgPjbcxVc",
  "https://media.licdn.com/dms/image/v2/C5622AQEjjSOjR3Ke6Q/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1629047569196?e=1766016000&v=beta&t=_1KU69xXNG79E9WGNm93NiyqptLUJ5D1YitxK3R2ljs",
  "https://media.licdn.com/dms/image/v2/C5622AQHfUdUSK-fb8g/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1628125088108?e=1766016000&v=beta&t=h57RyoXpLURhHF95zYrpnqx614E93Q46tFpTygzES9Y",
  "https://media.licdn.com/dms/image/v2/C5622AQGDxcWeizzIuQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1611308279762?e=1766016000&v=beta&t=5ronLdMHI0G600ZoDPpfuQg5nYdF0Hdb1narlodt73A",
  "https://media.licdn.com/dms/image/v2/C5622AQHM8H2rtd8UOg/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1608740927443?e=1766016000&v=beta&t=xrZv1SKTAhfl_rMjk3mG4-kfuKKcElSh3bbc86ZEy0o"
];

const TESTIMONIAL = {
  text: "Abhijith is a talented and versatile professional with a unique blend of skills and expertise. His strengths in people management and leadership are matched only by his strategic thinking and problem-solving skills.",
  author: "Deepraj R",
  role: "Associate Account Manager, Wattlecorp Cybersecurity Labs"
};

// --- HELPERS ---

const getProviderStyle = (provider) => {
  switch (provider) {
    case 'Google': return 'from-blue-500 to-green-500';
    case 'Google Cloud': return 'from-blue-600 to-blue-400';
    case 'Microsoft': return 'from-blue-600 to-cyan-500';
    case 'LinkedIn': return 'from-blue-700 to-blue-500';
    case 'ISRO': return 'from-orange-500 to-orange-600';
    case 'NPTEL': return 'from-teal-500 to-emerald-500';
    case 'Personal': return 'from-slate-600 to-slate-500';
    default: return 'from-primary-600 to-primary-400';
  }
};

const getProviderLogo = (provider) => {
   switch (provider) {
    case 'Google': 
    case 'Google Cloud': return Globe;
    case 'Microsoft': return Cpu;
    case 'LinkedIn': return Linkedin;
    case 'ISRO': return Globe; 
    case 'NPTEL': return GraduationCap;
    case 'Personal': return FileText;
    default: return Award;
  }
};

// --- COMPONENTS ---

const ScrollReveal = ({ children, delay = 0, className = "" }: { children?: React.ReactNode, delay?: number, className?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const NavButton = ({ id, label, active, onClick }: { id: string, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
      active
        ? "bg-white text-slate-900 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        : "text-slate-400 hover:text-white hover:bg-white/5"
    }`}
  >
    {label}
  </button>
);

const ProjectCard = ({ project }: { project: any }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="glass-panel rounded-2xl p-6 h-full flex flex-col hover:border-primary-500/30 transition-all duration-500 hover:-translate-y-1 group bg-gradient-to-b from-slate-800/40 to-slate-900/40 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className={`absolute -right-20 -top-20 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl transition-all duration-700 ${isExpanded ? 'scale-150 bg-primary-500/20' : ''}`} />

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-sm">
          {project.category}
        </div>
        <div className="p-2 rounded-full bg-slate-800/80 text-slate-500 group-hover:text-primary-400 group-hover:bg-primary-900/20 transition-colors backdrop-blur-sm border border-transparent group-hover:border-primary-500/20">
          <Construction size={18} />
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors leading-tight relative z-10">
        {project.title}
      </h3>
      
      <p className="text-slate-400 text-sm leading-relaxed mb-5 relative z-10">
        {project.details}
      </p>

      {/* Expanded Content */}
      <div className={`grid transition-all duration-500 ease-in-out relative z-10 overflow-hidden ${isExpanded ? 'grid-rows-[1fr] opacity-100 mb-5' : 'grid-rows-[0fr] opacity-0 mb-0'}`}>
        <div className="overflow-hidden">
           <div className="pt-4 border-t border-slate-700/50 space-y-3">
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold text-white mb-1"><Target size={12} className="text-primary-400"/> Scope</h4>
                <p className="text-xs text-slate-400 leading-relaxed pl-5">{project.scope}</p>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold text-white mb-1"><Zap size={12} className="text-yellow-400"/> Challenges</h4>
                <p className="text-xs text-slate-400 leading-relaxed pl-5">{project.challenges}</p>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold text-white mb-1"><CheckCircle2 size={12} className="text-emerald-400"/> Outcomes</h4>
                <p className="text-xs text-slate-400 leading-relaxed pl-5">{project.outcomes}</p>
              </div>
           </div>
        </div>
      </div>

      <div className="mt-auto relative z-10">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-2.5 mb-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 text-xs font-medium transition-all flex items-center justify-center gap-2 group/btn border border-slate-700/50 hover:border-slate-600"
        >
          {isExpanded ? (
            <>Show Less <ChevronUp size={14} /></>
          ) : (
            <>Learn More <ChevronDown size={14} /></>
          )}
        </button>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, tIdx) => (
            <span key={tIdx} className="text-[10px] text-primary-300 font-medium bg-primary-500/10 px-2 py-0.5 rounded border border-primary-500/10">#{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      
      const sections = ["home", "education", "experience", "leadership", "skills", "projects", "gallery", "documents", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= 400) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 font-sans selection:bg-primary-500/30 selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => scrollTo("home")}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform duration-300">A</div>
            <span className="text-xl font-bold tracking-tight text-white hidden sm:block">Abhijith<span className="text-primary-400">.E.S</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-1 p-1 rounded-full glass-panel border border-white/5 bg-slate-900/50">
            {[
              { id: "home", label: "Home" },
              { id: "education", label: "Education" },
              { id: "experience", label: "Exp." },
              { id: "projects", label: "Projects" },
              { id: "documents", label: "Certs" },
              { id: "contact", label: "Contact" },
            ].map(item => (
              <NavButton 
                key={item.id} 
                id={item.id} 
                label={item.label} 
                active={activeSection === item.id} 
                onClick={() => scrollTo(item.id)} 
              />
            ))}
          </div>
          
          <div className="hidden md:block">
             <a 
              href={DOCUMENTS[0].link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-white text-slate-900 text-xs font-bold transition-all hover:bg-slate-200 hover:scale-105 flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          <button className="lg:hidden text-slate-300 hover:text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden glass-panel border-t border-slate-800 px-6 py-6 flex flex-col gap-2 absolute w-full bg-slate-900/95 backdrop-blur-xl h-screen overflow-y-auto pb-32">
            {[
              { id: "home", label: "Home" },
              { id: "education", label: "Education" },
              { id: "experience", label: "Experience" },
              { id: "leadership", label: "Leadership" },
              { id: "skills", label: "Skills" },
              { id: "projects", label: "Projects" },
              { id: "gallery", label: "Gallery" },
              { id: "documents", label: "Certifications" },
              { id: "contact", label: "Contact" },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-left py-3 px-4 rounded-lg text-base font-medium transition-colors ${
                  activeSection === item.id ? "bg-primary-500/10 text-primary-400" : "text-slate-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
            <a 
              href={DOCUMENTS[0].link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 py-3 px-4 rounded-lg bg-primary-600/20 text-primary-400 font-bold text-center border border-primary-500/20 flex items-center justify-center gap-2"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[100px] animate-pulse-glow" />
          <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[120px]" />
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-fuchsia-600/5 rounded-full blur-[90px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-primary-300 text-xs font-semibold mb-6 backdrop-blur-md shadow-lg shadow-black/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]"></span>
                Available for new projects
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                Building <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-indigo-400 to-fuchsia-400 animate-gradient-x">
                  Visions
                </span>
                <span className="text-slate-500"> into</span><br/>
                Reality.
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-xl text-slate-300 mb-6 font-medium tracking-tight">
                {PERSONAL_DETAILS.title}
              </p>
              <p className="text-slate-400 mb-8 leading-relaxed max-w-xl text-base mx-auto lg:mx-0">
                {PERSONAL_DETAILS.summary}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button 
                  onClick={() => scrollTo("contact")}
                  className="px-8 py-3.5 rounded-full bg-white text-slate-900 font-bold text-base transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:-translate-y-1 hover:scale-105 flex items-center gap-2"
                >
                  <Mail size={18} /> Get in Touch
                </button>
                <button 
                  onClick={() => scrollTo("projects")}
                  className="px-8 py-3.5 rounded-full glass-panel text-white hover:bg-white/10 font-bold text-base transition-all flex items-center gap-2 group hover:-translate-y-1 border border-white/10"
                >
                  View Work <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                </button>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={200} className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group animate-float w-full max-w-md lg:max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-fuchsia-600 rounded-[2rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
              
              <div className="relative aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 group-hover:border-primary-500/30 transition-all duration-500 bg-slate-900 shadow-2xl">
                <img 
                  src={PERSONAL_DETAILS.image} 
                  alt={PERSONAL_DETAILS.name} 
                  className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 filter brightness-110"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(PERSONAL_DETAILS.name)}&background=0ea5e9&color=fff&size=512&font-size=0.33`;
                    e.currentTarget.onerror = null; 
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80"></div>
                
                <div className="absolute bottom-6 left-6 right-6">
                   <div className="glass-panel p-5 rounded-xl border border-white/10 backdrop-blur-md">
                      <p className="text-white font-bold text-lg mb-0.5">{PERSONAL_DETAILS.name}</p>
                      <p className="text-primary-400 text-xs font-medium tracking-wide uppercase">Civil Engineer & Designer</p>
                   </div>
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-2 lg:-left-6 glass-panel p-4 rounded-xl flex items-center gap-3 animate-bounce-slow shadow-xl border border-white/10 bg-slate-900/80 backdrop-blur-xl z-20">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-blue-600 flex items-center justify-center text-white border border-white/20 shadow-lg shadow-primary-500/30">
                  <Construction size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Education</p>
                  <p className="text-white font-bold text-base">B.Tech Civil</p>
                </div>
              </div>
              
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About & Stats */}
      <section className="py-24 bg-slate-900/30 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full"></span>
              <h2 className="text-3xl font-bold text-white">About The Engineer</h2>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <div className="mb-8 p-6 glass-panel rounded-2xl border-l-4 border-primary-500 relative bg-slate-800/40 shadow-xl">
                <Quote className="absolute top-4 right-4 text-slate-700/50" size={32} />
                <p className="text-lg text-slate-200 italic leading-relaxed relative z-10 font-medium">
                  "{PERSONAL_DETAILS.career_objective}"
                </p>
              </div>

              <p className="text-slate-400 leading-relaxed mb-8 text-base">
                {PERSONAL_DETAILS.about}
              </p>
            </div>

            <div className="mt-8">
               <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2"><Globe size={18} className="text-primary-500"/> Linguistic Capabilities</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {SKILLS.languages.map((lang, idx) => (
                   <div key={idx} className="bg-slate-800/40 p-4 rounded-xl border border-white/5 flex flex-col gap-2 hover:border-primary-500/30 transition-all hover:bg-slate-800/60">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-bold text-base">{lang.name}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700/50 text-primary-400 uppercase tracking-wide border border-white/5">{lang.level}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-700/50 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary-600 to-indigo-500 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(14,165,233,0.4)]" 
                          style={{ width: `${lang.percent}%` }}
                        ></div>
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          </ScrollReveal>
          
          <div className="flex flex-col gap-6">
             <div className="grid grid-cols-2 gap-5 self-center">
                {[
                  { val: "4+", label: "Years in Design" },
                  { val: "5+", label: "Leadership Roles" },
                  { val: "25+", label: "Certifications" },
                  { val: "2", label: "Degrees Earned" }
                ].map((stat, idx) => (
                  <ScrollReveal key={idx} delay={idx * 100}>
                    <div className="glass-panel p-8 rounded-[2rem] text-center hover:-translate-y-1 transition-transform duration-500 border border-white/5 bg-gradient-to-br from-slate-800/50 to-slate-900/50 hover:from-slate-800 hover:to-slate-900 group shadow-xl">
                      <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 mb-2 group-hover:from-white group-hover:to-primary-400 transition-all">{stat.val}</div>
                      <div className="text-slate-400 font-semibold uppercase tracking-wider text-xs group-hover:text-slate-300">{stat.label}</div>
                    </div>
                  </ScrollReveal>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-950 to-slate-900">
         <div className="max-w-7xl mx-auto px-6 relative z-10">
           <ScrollReveal>
             <div className="text-center mb-16">
               <div className="inline-flex p-3 rounded-xl bg-slate-800/50 text-emerald-500 border border-white/5 mb-4 shadow-lg shadow-emerald-500/10">
                 <GraduationCap size={32} />
               </div>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Academic Foundation</h2>
               <p className="text-slate-400 text-base max-w-xl mx-auto">Dual degrees in engineering provide a unique perspective on structure and systems.</p>
             </div>
           </ScrollReveal>

           <div className="grid md:grid-cols-3 gap-6">
             {EDUCATION.map((edu, idx) => (
               <ScrollReveal key={idx} delay={idx * 150} className="h-full">
                 <div className="glass-panel p-6 rounded-2xl h-full border border-white/5 bg-slate-800/20 hover:bg-slate-800/50 transition-all hover:-translate-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-24 bg-emerald-500/5 rounded-full blur-[60px] group-hover:bg-emerald-500/10 transition-colors"></div>
                    <div className="relative z-10">
                      <div className="mb-4">
                        <span className="text-emerald-400 text-xs font-bold bg-emerald-900/30 px-2.5 py-1 rounded-full border border-emerald-500/20">{edu.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1 leading-tight">{edu.degree}</h3>
                      <p className="text-white/80 font-medium text-sm mb-1">{edu.institution}</p>
                      {edu.university && <p className="text-slate-500 text-xs mb-3">{edu.university}</p>}
                      <div className="w-full h-px bg-white/5 my-3"></div>
                      <p className="text-slate-400 text-sm leading-relaxed">{edu.desc}</p>
                    </div>
                 </div>
               </ScrollReveal>
             ))}
           </div>
         </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="flex flex-col items-center gap-3 mb-16 text-center">
              <div className="p-3 rounded-xl bg-slate-800/50 text-primary-500 border border-white/5 mb-2 shadow-lg shadow-primary-500/10">
                <Briefcase size={32} /> 
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Professional Experience
              </h2>
              <p className="text-slate-400 max-w-lg text-base">A timeline of career growth and engineering excellence.</p>
            </div>
          </ScrollReveal>

          <div className="space-y-12 relative">
             {/* Timeline Line */}
             <div className="absolute left-6 md:left-9 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary-500 via-indigo-900/50 to-slate-800"></div>

             {EXPERIENCE.map((exp, idx) => (
               <ScrollReveal key={idx} delay={idx * 100}>
                 <div className="relative pl-20 md:pl-28 group">
                    {/* Timeline Dot */}
                    <div className="absolute left-3.5 md:left-[28px] top-6 w-5 h-5 rounded-full bg-slate-900 border-[3px] border-primary-500 shadow-[0_0_15px_rgba(14,165,233,0.6)] z-10 group-hover:scale-125 transition-transform duration-300 group-hover:bg-primary-500"></div>
                    
                    {/* Year Marker */}
                    <div className="absolute left-0 -translate-x-full md:block hidden pr-10 top-6 w-32 text-right">
                       <span className="text-base font-bold text-slate-500 group-hover:text-primary-400 transition-colors font-mono">{exp.roles[0].dates.split(' - ')[0]}</span>
                    </div>

                    <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-primary-500/30 bg-slate-800/20 hover:bg-slate-800/40 transition-all duration-500 hover:shadow-xl hover:shadow-primary-900/10 hover:-translate-y-1">
                       <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 gap-3">
                          <div>
                            <h3 className="text-2xl font-bold text-white group-hover:text-primary-400 transition-colors">{exp.company}</h3>
                            {exp.location && (
                              <p className="text-slate-400 text-sm flex items-center gap-1.5 mt-1 font-medium">
                                <MapPin size={14} className="text-slate-500" /> {exp.location}
                              </p>
                            )}
                          </div>
                          <span className="self-start px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                            {exp.type}
                          </span>
                       </div>

                       <div className="space-y-8">
                         {exp.roles.map((role, rIdx) => (
                           <div key={rIdx} className="relative pl-5 border-l-2 border-slate-700/50 hover:border-primary-500/50 transition-colors">
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-3">
                                <h4 className="text-lg font-bold text-slate-200">{role.title}</h4>
                                <span className="text-primary-300 text-[10px] font-mono bg-primary-900/30 px-2 py-1 rounded border border-primary-500/10">{role.dates}</span>
                              </div>
                              {role.desc && (
                                <p className="text-slate-400 text-sm leading-relaxed">
                                  {role.desc}
                                </p>
                              )}
                           </div>
                         ))}
                       </div>
                    </div>
                 </div>
               </ScrollReveal>
             ))}
          </div>
        </div>
      </section>

      {/* Leadership & Co-Curricular Section */}
      <section id="leadership" className="py-24 bg-slate-900/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
               <div className="inline-flex p-3 rounded-xl bg-slate-800/50 text-purple-500 border border-white/5 mb-4 shadow-lg shadow-purple-500/10">
                 <Heart size={32} />
               </div>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Leadership & Community</h2>
               <p className="text-slate-400 text-base">Impact through responsibility and co-curricular engagement.</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-5 mb-10">
            {LEADERSHIP.map((role, idx) => (
              <ScrollReveal key={idx} delay={idx * 50}>
                 <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-purple-500/30 bg-slate-800/10 hover:bg-slate-800/30 transition-all hover:-translate-y-1 group">
                    <div className="flex justify-between items-start mb-3">
                       <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">{role.title}</h3>
                       <span className="text-slate-500 text-[10px] font-mono border border-slate-700 px-1.5 py-0.5 rounded">{role.dates}</span>
                    </div>
                    <div className="text-purple-300 font-medium mb-3 text-xs uppercase tracking-wide">{role.org}</div>
                    <p className="text-slate-400 text-sm leading-relaxed">{role.desc}</p>
                 </div>
              </ScrollReveal>
            ))}
          </div>

          <h3 className="text-xl font-bold text-white mb-6 pl-2 border-l-4 border-purple-500">Co-Curricular Activities</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CO_CURRICULAR.map((act, idx) => {
              const Icon = act.icon;
              return (
                <ScrollReveal key={idx} delay={idx * 50 + 200}>
                   <div className="glass-panel p-5 rounded-xl border border-white/5 flex items-start gap-4 hover:bg-slate-800/40 transition-all">
                      <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-sm mb-1">{act.name}</h4>
                        <p className="text-slate-400 text-xs leading-snug">{act.desc}</p>
                      </div>
                   </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-900/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                 <Layers className="text-primary-500" size={36} /> Technical Arsenal
               </h2>
               <p className="text-slate-400 text-base">A robust set of tools for engineering, design, and management.</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Engineering */}
            <ScrollReveal delay={100} className="lg:col-span-2">
              <div className="glass-panel p-8 rounded-[2rem] h-full relative overflow-hidden group hover:bg-slate-800/50 transition-all duration-500 hover:shadow-xl border border-white/5 hover:border-orange-500/20">
                <div className="absolute top-0 right-0 p-32 bg-orange-500/5 rounded-full blur-[80px] group-hover:bg-orange-500/10 transition-colors"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-600/20 flex items-center justify-center text-orange-400 shadow-xl shadow-orange-500/10 border border-orange-500/10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-out">
                      <Ruler size={30} />
                    </div>
                    <div>
                       <h3 className="text-2xl font-bold text-white mb-1">Engineering & Design</h3>
                       <p className="text-orange-400/80 font-medium text-sm">Core Civil & Architectural Competencies</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {SKILLS.engineering.map((skill, i) => (
                      <span key={i} className="px-3.5 py-1.5 rounded-lg bg-slate-900/50 border border-white/5 text-orange-100 hover:bg-orange-500/20 hover:border-orange-500/30 transition-all font-medium text-sm hover:-translate-y-1 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Tech */}
            <ScrollReveal delay={200}>
               <div className="glass-panel p-8 rounded-[2rem] h-full relative overflow-hidden group hover:bg-slate-800/50 transition-all duration-500 hover:shadow-xl border border-white/5 hover:border-blue-500/20">
                <div className="absolute top-0 right-0 p-32 bg-blue-500/5 rounded-full blur-[80px] group-hover:bg-blue-500/10 transition-colors"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-blue-400 shadow-xl shadow-blue-500/10 border border-blue-500/10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-out">
                      <Cpu size={30} />
                    </div>
                    <div>
                       <h3 className="text-2xl font-bold text-white mb-1">Tech & Cloud</h3>
                       <p className="text-blue-400/80 font-medium text-sm">Programming & Infra</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {SKILLS.tech.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-900/50 border border-white/5 text-blue-100 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all text-sm font-medium hover:-translate-y-1 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Creative */}
            <ScrollReveal delay={300}>
              <div className="glass-panel p-8 rounded-[2rem] h-full relative overflow-hidden group hover:bg-slate-800/50 transition-all duration-500 hover:shadow-xl border border-white/5 hover:border-purple-500/20">
                <div className="absolute top-0 right-0 p-32 bg-purple-500/5 rounded-full blur-[80px] group-hover:bg-purple-500/10 transition-colors"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-purple-400 shadow-xl shadow-purple-500/10 border border-purple-500/10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-out">
                      <PenTool size={30} />
                    </div>
                    <div>
                       <h3 className="text-2xl font-bold text-white mb-1">Creative Suite</h3>
                       <p className="text-purple-400/80 font-medium text-sm">Visual Design & Media</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {SKILLS.creative.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-900/50 border border-white/5 text-purple-100 hover:bg-purple-500/20 hover:border-purple-500/30 transition-all text-sm font-medium hover:-translate-y-1 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Soft Skills */}
            <ScrollReveal delay={400} className="lg:col-span-2">
              <div className="glass-panel p-8 rounded-[2rem] h-full relative overflow-hidden group hover:bg-slate-800/50 transition-all duration-500 hover:shadow-xl border border-white/5 hover:border-emerald-500/20">
                <div className="absolute top-0 right-0 p-32 bg-emerald-500/5 rounded-full blur-[80px] group-hover:bg-emerald-500/10 transition-colors"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center text-emerald-400 shadow-xl shadow-emerald-500/10 border border-emerald-500/10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 ease-out">
                      <Users size={30} />
                    </div>
                    <div>
                       <h3 className="text-2xl font-bold text-white mb-1">Soft Skills & Leadership</h3>
                       <p className="text-emerald-400/80 font-medium text-sm">Management & Communication</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {SKILLS.soft.map((skill, i) => (
                      <span key={i} className="px-3.5 py-1.5 rounded-lg bg-slate-900/50 border border-white/5 text-emerald-100 hover:bg-emerald-500/20 hover:border-emerald-500/30 transition-all font-medium text-sm hover:-translate-y-1 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
             <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">Selected Projects</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {PROJECTS.map((project, idx) => (
              <ScrollReveal key={idx} delay={idx * 150} className="h-full">
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-slate-900/30 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-6">
            <ScrollReveal>
               <div className="text-center mb-12">
                 <div className="inline-flex p-3 rounded-xl bg-slate-800/50 text-pink-500 border border-white/5 mb-4 shadow-lg shadow-pink-500/10">
                   <Camera size={32} />
                 </div>
                 <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Moments</h2>
                 <p className="text-slate-400 text-base">A glimpse into my professional and community life.</p>
               </div>
            </ScrollReveal>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
               {GALLERY_IMAGES.map((src, idx) => (
                 <ScrollReveal key={idx} delay={idx * 50}>
                    <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg group">
                       <img 
                          src={src} 
                          alt={`Gallery image ${idx+1}`} 
                          className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700" 
                          loading="lazy"
                       />
                       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <ImageIcon className="text-white/80" />
                       </div>
                    </div>
                 </ScrollReveal>
               ))}
            </div>
         </div>
      </section>

      {/* Documents/Certificates Gallery */}
      <section id="documents" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
             <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center justify-center gap-3 mb-4">
                 <Award className="text-primary-500" size={36} /> Certifications
               </h2>
               <p className="text-slate-400 text-base">Continuous learning and professional verification.</p>
             </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {DOCUMENTS.map((doc, idx) => {
              const Icon = getProviderLogo(doc.provider);
              return (
                <ScrollReveal key={idx} delay={idx * 50}>
                  <a 
                    href={doc.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block h-full group perspective-1000"
                  >
                    <div className="glass-panel rounded-xl overflow-hidden h-full hover:ring-2 ring-primary-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/20 transform-style-3d bg-slate-800 border border-white/5">
                      {/* Thumbnail Header */}
                      <div className={`h-28 bg-gradient-to-br ${getProviderStyle(doc.provider)} p-5 flex items-start justify-between relative overflow-hidden`}>
                         <Icon className="text-white opacity-90 relative z-10 drop-shadow-md" size={28} />
                         <ExternalLink size={16} className="text-white/70 relative z-10 group-hover:text-white transition-colors" />
                         
                         {/* Decorative giant icon */}
                         <div className="absolute -bottom-5 -right-5 text-white opacity-10 transform rotate-[-15deg] group-hover:scale-110 transition-transform duration-500">
                            <Icon size={120} />
                         </div>
                      </div>
                      
                      <div className="p-5 flex flex-col h-[calc(100%-7rem)]">
                        <div className="text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-wider flex items-center gap-2">
                           {doc.type}
                        </div>
                        <h3 className="text-white font-bold leading-snug mb-3 group-hover:text-primary-400 transition-colors line-clamp-2 text-base">
                          {doc.title}
                        </h3>
                        <div className="mt-auto pt-3 border-t border-slate-700/50 flex justify-between items-center">
                          <p className="text-[10px] text-slate-400 font-medium">Issued by {doc.provider}</p>
                          <ArrowUp className="text-slate-500 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                        </div>
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-600/5 z-0"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="glass-panel p-10 md:p-16 rounded-[2.5rem] text-center relative bg-gradient-to-b from-slate-800/80 to-slate-900/80 border border-white/10 shadow-2xl backdrop-blur-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-slate-800 border-4 border-slate-950 flex items-center justify-center text-primary-500 shadow-2xl shadow-primary-500/20">
                 <Quote size={40} />
              </div>
              
              <div className="mt-6 mb-8 text-xl md:text-2xl font-medium text-slate-200 leading-relaxed italic relative z-10 font-serif">
                "{TESTIMONIAL.text}"
              </div>
              
              <div>
                <div className="text-white font-bold text-lg tracking-wide">{TESTIMONIAL.author}</div>
                <div className="text-primary-400 font-medium mt-1 text-base">{TESTIMONIAL.role}</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Let's Work Together</h2>
            <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
              I'm currently available for new opportunities in Civil Engineering and Design.
              Whether you have a question about my projects or just want to say hi, my inbox is always open!
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-5 mb-16">
               <a href={`mailto:${PERSONAL_DETAILS.email}`} className="glass-panel px-8 py-6 rounded-[1.5rem] flex items-center gap-5 hover:bg-slate-800 transition-colors text-left group hover:scale-105 duration-300 border border-white/5 hover:border-primary-500/30 bg-slate-900/50">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-primary-400 group-hover:bg-primary-600 group-hover:text-white transition-all shadow-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 group-hover:text-primary-300 transition-colors">Email Me</div>
                    <div className="text-white font-bold text-lg md:text-xl">{PERSONAL_DETAILS.email}</div>
                  </div>
               </a>

               <a href={`tel:${PERSONAL_DETAILS.phone}`} className="glass-panel px-8 py-6 rounded-[1.5rem] flex items-center gap-5 hover:bg-slate-800 transition-colors text-left group hover:scale-105 duration-300 border border-white/5 hover:border-emerald-500/30 bg-slate-900/50">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 group-hover:text-emerald-300 transition-colors">Call Me</div>
                    <div className="text-white font-bold text-lg md:text-xl">{PERSONAL_DETAILS.phone}</div>
                  </div>
               </a>
            </div>

            <div className="flex justify-center gap-6">
              <a href={PERSONAL_DETAILS.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl glass-panel text-slate-400 hover:text-white hover:bg-[#0077b5] transition-all hover:-translate-y-2 shadow-xl border border-white/5" title="LinkedIn">
                <Linkedin size={28} />
              </a>
              <a href={DOCUMENTS[0].link} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl glass-panel text-slate-400 hover:text-white hover:bg-red-500 transition-all hover:-translate-y-2 shadow-xl border border-white/5" title="Resume PDF">
                <FileText size={28} />
              </a>
            </div>

            <footer className="mt-24 pt-8 border-t border-white/5 text-slate-500 text-sm">
              <p className="flex items-center justify-center gap-2 font-medium">
                © {new Date().getFullYear()} {PERSONAL_DETAILS.name}. 
                <span className="hidden sm:inline opacity-70">Crafted with passion & engineering precision.</span>
              </p>
            </footer>
          </ScrollReveal>
        </div>
      </section>

      {/* Back to Top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 p-4 rounded-full bg-white text-slate-900 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-110 transition-all z-40 ${
          showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <ArrowUp size={20} strokeWidth={3} />
      </button>

    </div>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<App />);