import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, ArrowRight, MapPin, Mail, Github, Linkedin, 
  ExternalLink, Code, Cpu, Server, TrendingUp 
} from 'lucide-react';

// --- CONFIGURATION & DATA ---

// ➡️ NEW: Array of distinct background images for each section
const BACKGROUND_IMAGES = {
    home: 'https://img.lovepik.com/background/20211021/large/lovepik-modern-high-tech-aesthetic-background-image_400426724.jpg', // Modern Abstract/Tech
    about: 'https://png.pngtree.com/thumb_back/fw800/background/20231227/pngtree-aesthetic-futuristic-techno-texture-an-abstract-technology-illustration-graphic-concept-to-image_13884297.png', // Team/Office Vibe
    projects: 'https://png.pngtree.com/thumb_back/fw800/background/20231227/pngtree-aesthetic-futuristic-techno-texture-an-abstract-technology-illustration-graphic-concept-to-image_13884297.png', // Code/Keyboard
    blogs: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Coffee/Writing
    contact: 'https://img.freepik.com/premium-vector/abstract-background-with-technology-circuit-board-texture_41981-67.jpg', // Minimalist Desk/Setup
};

const PROJECTS_DATA = [
    { 
        title: "Vercel Dashboard Clone", 
        description: "Reimagining the Vercel dashboard experience with Framer Motion and modern Tailwind CSS. Focus on performance and visual hierarchy.", 
        tags: ["React", "Tailwind CSS", "Framer Motion"],
    },
    { 
        title: "Headless E-commerce Frontend", 
        description: "High-performance, headless e-commerce frontend built on Next.js, optimized for Core Web Vitals and large product catalogs.", 
        tags: ["Next.js", "GraphQL", "TypeScript"],
    },
    { 
        title: "Cross-Platform Task Manager", 
        description: "Cross-platform mobile application for task management, featuring smooth animations and native module integration built with React Native.", 
        tags: ["React Native", "Expo", "TypeScript"],
    },
];

// --- ANIMATION VARIANTS ---

const panelVariants = {
  hidden: (dir) => ({
    opacity: 0,
    x: dir === 'right' ? '100%' : 0,
    y: dir === 'bottom' ? '100%' : 0,
  }),
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.45, ease: [0.22, 0.9, 0.2, 1] } },
  exit: (dir) => ({
    opacity: 0,
    x: dir === 'right' ? '100%' : 0,
    y: dir === 'bottom' ? '100%' : 0,
    transition: { duration: 0.35, ease: [0.25, 0.8, 0.25, 1] },
  }),
};

const heroTextVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut' } },
};

const heroSubVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: 'easeOut', delay: 0.2 } },
};

// --- UTILITY COMPONENTS ---

const PrimaryButton = ({ children, className = '', onClick, ...props }) => (
  <motion.button
    className={`px-6 py-3 rounded-none border border-white text-sm font-medium bg-transparent text-white hover:bg-white/10 transition-colors uppercase tracking-widest ${className}`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    {...props}
  >
    {children}
  </motion.button>
);

// --- NAVIGATION (Responsive with Mobile Hamburger) ---

const MinimalRightNav = ({ currentPanel, setCurrentPanel }) => {
  const navItems = [
    { label: 'Home', key: 'home' },
    { label: 'About', key: 'about' },
    { label: 'Projects', key: 'projects' },
    { label: 'Blogs', key: 'blogs' },
    { label: 'Contact', key: 'contact' },
  ];

  const [isOpen, setIsOpen] = useState(false);

  const mobileMenuVariants = {
    closed: { opacity: 0, y: -24 },
    open: { opacity: 1, y: 0, transition: { staggerChildren: 0.06 } },
  };

  const mobileItem = {
    closed: { opacity: 0, y: -8 },
    open: { opacity: 1, y: 0, transition: { duration: 0.28 } },
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setIsOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {/* Top Left Logo */}
      <motion.div
        className="fixed top-6 left-6 z-50 text-white text-sm font-bold tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        MAHESH.DEV
      </motion.div>

      {/* Right-side decorative dots (desktop only) */}
      <motion.div
        className="hidden md:flex fixed top-1/2 right-4 -translate-y-1/2 z-50 flex-col space-y-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
      </motion.div>

      {/* Desktop center pill nav (hidden on small screens) */}
      <motion.nav
        className="hidden sm:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-50 items-center space-x-3 bg-white/5 backdrop-blur rounded-full px-4 py-2 text-xs text-white/90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {navItems.map((item) => (
          <motion.button
            key={item.key}
            onClick={() => setCurrentPanel(item.key)}
            className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${currentPanel === item.key ? 'bg-white text-black' : 'hover:bg-white/10'}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            {item.label}
          </motion.button>
        ))}
      </motion.nav>

      {/* Mobile hamburger */}
      <div className="fixed top-6 right-6 z-50 md:hidden">
        <button
          onClick={() => setIsOpen((s) => !s)}
          aria-label="Open menu"
          className="p-2 rounded-lg bg-white/6 backdrop-blur text-white"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-8"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="space-y-6 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              {navItems.map((item) => (
                <motion.button
                  key={item.key}
                  variants={mobileItem}
                  onClick={() => { setCurrentPanel(item.key); setIsOpen(false); }}
                  className="block text-2xl text-white font-semibold tracking-wider px-6 py-3 rounded-md hover:bg-white/6 transition-all"
                >
                  {item.label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


// --- HERO SECTION (Landing Page) ---

const HeroSection = ({ setCurrentPanel }) => {
  const backgroundImage = BACKGROUND_IMAGES.home;

  return (
    <div className="relative mt-3 w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      
      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/70 backdrop-brightness-[0.7]">
        {/* Right side styling stripes for visual interest */}
        <div className="absolute top-0 right-0 h-full w-1/4 flex">
          <div className="w-1/4 bg-black/50"></div>
          <div className="w-1/4 bg-black/30"></div>
          <div className="w-1/4 bg-black/10"></div>
          <div className="w-1/4 bg-transparent"></div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-24 max-w-4xl">
        <motion.h1
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          className="text-7xl sm:text-8xl md:text-9xl font-black text-white tracking-tighter mb-4"
        >
          Mahesh
        </motion.h1>

        <motion.p
          variants={heroSubVariants}
          initial="hidden"
          animate="visible"
          className="text-3xl sm:text-4xl text-white font-light max-w-xl tracking-wide"
        >
          I'm a **Front-End Developer**
        </motion.p>
        <motion.p
          variants={heroSubVariants}
          initial="hidden"
          animate="visible"
          className="text-lg text-white/80 font-light max-w-xl tracking-wide mt-6 mb-10"
          style={{ transitionDelay: '0.4s' }}
        >
          Crafting modern, high-performance web experiences with React, Next.js, and TypeScript. Let's build something exceptional.
        </motion.p>
        
        {/* EXPLORE Button */}
        <motion.div
            initial="hidden"
            animate="visible"
            variants={heroSubVariants}
            style={{ transitionDelay: '0.6s' }}
        >
            <PrimaryButton onClick={() => setCurrentPanel('projects')}>
              View Work
            </PrimaryButton>
        </motion.div>
      </div>
    </div>
  );
};


// --- SLIDE-IN PANEL TEMPLATE ---

const PanelHeader = ({ title, onClose }) => (
  <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
    <h2 className="text-3xl font-bold text-white">{title}</h2>
    <motion.button
      onClick={onClose}
      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <X className="w-6 h-6 text-white" />
    </motion.button>
  </div>
);

const SlideInPanel = ({ title, content, onClose, sectionKey }) => {
  const backgroundImage = BACKGROUND_IMAGES[sectionKey];
  
  return (
    <motion.div
      variants={panelVariants}
      custom={typeof window !== 'undefined' && window.innerWidth < 768 ? 'bottom' : 'right'}
      initial="hidden"
      animate="visible"
      exit="exit"
      drag={typeof window !== 'undefined' && window.innerWidth < 768 ? 'y' : 'x'}
      dragDirectionLock
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={(e, info) => {
        const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
        const delta = mobile ? info.offset.y : info.offset.x;
        if (Math.abs(delta) > (mobile ? 120 : 200)) onClose();
      }}
      className="fixed inset-0 z-40 overflow-y-auto w-full"
    >
      {/* Unique Background Image for this Panel */}
      <div 
        className="fixed inset-0 bg-cover bg-center transition-opacity duration-1000 -z-10"
        style={{ backgroundImage: `url('${backgroundImage}')`, opacity: 0.18, filter: 'brightness(0.85) saturate(0.9)'}}
      />
      {/* Adjusted dark overlay so image shows subtly */}
      <div className="fixed inset-0 bg-black/70 -z-10" />

      {/* Actual Panel Content */}
      <div className="min-h-screen pt-20 p-8 md:pt-28 md:p-16 relative z-10">
        <PanelHeader title={title} onClose={onClose} />
        {content}
      </div>
    </motion.div>
  );
};

// --- Panel Content Components ---

const AboutContent = () => (
    <div className="max-w-3xl space-y-7">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
        >
            <h3 className="text-2xl font-bold text-white mb-4">The Architect's Mindset</h3>
            <p className="text-xl text-white/80 leading-relaxed">
                I'm a **Front-End Architect** based in Chennai, India, with **4 years** of experience specializing in building robust, high-availability user interfaces.
            </p>
            <p className="text-xl text-white/80 leading-relaxed">
                My passion lies in blending clean code architecture with seamless user experiences. I focus on modular design, efficient state management, and ensuring every application is fast and accessible.
            </p>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-8 border-t border-white/10"
        >
            <h3 className="text-2xl font-bold text-white mb-6">Expertise</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                    { icon: Code, title: 'React Ecosystem', desc: 'Expert in React, Next.js, and server-side component architecture.' },
                    { icon: Cpu, title: 'TypeScript First', desc: 'Building scalable, type-safe codebases to eliminate runtime errors.' },
                    { icon: Server, title: 'API Integration', desc: 'Seamless consumption of GraphQL and REST APIs.' },
                    { icon: TrendingUp, title: 'Performance', desc: 'Optimizing Core Web Vitals for top-tier speed and responsiveness.' },
                ].map((expertise, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.05 }}
                        className="p-4 bg-white/5 rounded-lg border border-white/10"
                    >
                        <expertise.icon className="w-6 h-6 text-yellow-400 mb-2" />
                        <h4 className="font-semibold text-white mb-1">{expertise.title}</h4>
                        <p className="text-sm text-white/60">{expertise.desc}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    </div>
);

const ProjectsContent = () => (
    <div className="max-w-4xl space-y-6">
        {PROJECTS_DATA.map((project, i) => (
            <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="p-6 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group"
            >
                <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <ExternalLink className="w-5 h-5 text-white/50 group-hover:text-white/80 transition-colors flex-shrink-0 ml-4" />
                </div>
                <p className="text-white/70 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span key={tag} className="text-xs px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
            </motion.div>
        ))}
    </div>
);

const BlogsContent = () => (
    <div className="max-w-3xl space-y-4">
        <h3 className="text-xl text-white/70 mb-4">Sharing insights on web development and architecture.</h3>
        {[
            'Why Reusable Components Matter in React and How to Build Them',
            'Mastering TypeScript for Scalable Front-End Applications',
            'Optimizing Next.js for Sub-Second Loading Times: A Deep Dive into Core Web Vitals',
            'My Guide to Hosting Apps on App Store & Play Store (React Native)',
        ].map((blog, i) => (
            <motion.a
                key={i}
                href="#"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="block p-6 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all group"
            >
                <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-white group-hover:text-white/80 transition-colors leading-snug flex-1">
                        {blog}
                    </h3>
                    <ArrowRight className="w-5 h-5 text-green-400/70 group-hover:text-green-400 transition-colors flex-shrink-0 ml-4 mt-1" />
                </div>
            </motion.a>
        ))}
    </div>
);

const ContactContent = () => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-8 text-center max-w-lg mx-auto"
    >
        <p className="text-xl text-white/70">Ready to start a project? I'm available for new opportunities.</p>

        <div className="space-y-4">
            <div className="flex items-center justify-center space-x-3 text-white/80">
                <Mail className="w-5 h-5 text-red-400" />
                <a href="mailto:maheshinho10@gmail.com" className="hover:text-white transition-colors text-lg font-medium">
                    maheshinho10@gmail.com
                </a>
            </div>
            <div className="flex items-center justify-center space-x-3 text-white/80">
                <MapPin className="w-5 h-5 text-white/50" />
                <span>Chennai, India | Remote</span>
            </div>
        </div>

        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = 'mailto:maheshinho10@gmail.com'}
            className="mx-auto px-8 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors flex items-center space-x-2"
        >
            <span>Send a Message</span>
            <ArrowRight className="w-4 h-4" />
        </motion.button>

        <div className="flex items-center justify-center space-x-6 pt-8 border-t border-white/10">
            {[
                { icon: Github, href: '#', label: 'GitHub' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
            ].map((social) => (
                <motion.a
                    key={social.label}
                    href={social.href}
                    className="p-3 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <social.icon className="w-5 h-5 text-white/70" />
                </motion.a>
            ))}
        </div>
    </motion.div>
);


// --- MAIN APPLICATION ---

export default function App() {
  const [currentPanel, setCurrentPanel] = useState('home');

  const handleClosePanel = () => {
    setCurrentPanel('home');
  };

  const handlePanelClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClosePanel();
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleClosePanel();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Load McLaren font for the entire site (replaceable)
  useEffect(() => {
    try {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=McLaren:wght@400;700&display=swap';
      document.head.appendChild(link);
      document.body.style.fontFamily = "'McLaren', system-ui, -apple-system, 'Segoe UI', Roboto, Arial";
    } catch (e) {
      // silent fail
    }
  }, []);

  // Mapping Panel name to its content component
  const getPanel = () => {
    switch (currentPanel) {
      case 'about':
        return <SlideInPanel title="About Me" content={<AboutContent />} onClose={handleClosePanel} sectionKey="about" />;
      case 'projects':
        return <SlideInPanel title="My Projects" content={<ProjectsContent />} onClose={handleClosePanel} sectionKey="projects" />;
      case 'blogs':
        return <SlideInPanel title="Tech Blogs" content={<BlogsContent />} onClose={handleClosePanel} sectionKey="blogs" />;
      case 'contact':
        return <SlideInPanel title="Contact" content={<ContactContent />} onClose={handleClosePanel} sectionKey="contact" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Hero Background (Always Visible) */}
      <HeroSection setCurrentPanel={setCurrentPanel} />

      {/* Navigation */}
      <MinimalRightNav currentPanel={currentPanel} setCurrentPanel={setCurrentPanel} />

      {/* Panels Overlay and Slide-in Panels */}
      <AnimatePresence>
        {currentPanel !== 'home' && (
          <>
            {/* Dark Overlay (Clicking this closes the panel) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handlePanelClick}
              className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm"
            />

            {/* Panel Container (Right side slide-in) */}
            <div className="fixed inset-0 z-40 overflow-hidden flex justify-end">
              {/* Render the active panel */}
              {getPanel()}
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Keyboard Hint */}
      {currentPanel !== 'home' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 text-white/50 text-sm font-light"
        >
          Press <span className="text-white/70 font-medium">ESC</span> to close
        </motion.div>
      )}
    </div>
  );
}