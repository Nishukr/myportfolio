import React, { useState } from 'react';
import { motion } from 'framer-motion';

// --- ICONS (Import all at the top) ---
import { FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaNodeJs, FaReact, FaJava, FaGit, FaGithub, FaXTwitter, FaLinkedin, FaCode } from 'react-icons/fa6';
import { SiExpress, SiMongodb, SiRedux, SiTailwindcss, SiCplusplus, SiMysql, SiVscodium, SiLeetcode } from 'react-icons/si';
// At the top of App.js
// At the top of App.js, with your other imports
import { TypeAnimation } from 'react-type-animation';


// --- STYLES (One single import) ---
import './App.css';

// ============================================================================
// --- 1. HEADER COMPONENT (WITH LOGO ANIMATION) ---
// ============================================================================
// --- 1. HEADER COMPONENT (WITH SCROLL-BASED LOGO ANIMATION) ---
// ============================================================================
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  // State to track the scroll percentage
  const [scrollPercentage, setScrollPercentage] = useState(0);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    closeMenu();
  };
  
  // Effect to listen for scroll events
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      setScrollPercentage(scrolled);
    };

    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component unmounts
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Inline style to create the gradient animation
  const logoStyle = {
    backgroundImage: `linear-gradient(to right, var(--accent-color), var(--accent-color) 50%, var(--text-primary) 50%)`,
    backgroundSize: '200% 100%',
    backgroundPosition: `${100 - scrollPercentage}% 0`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    transition: 'background-position 0.1s ease-out', // Smooths the animation slightly
  };

  return (
    <header className={menuOpen ? "menu-active" : ""}>
      <motion.div 
        className="logo"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
      >
        {/* Apply the animated style to the <a> tag */}
        <a href="#home" onClick={() => scrollToSection('home')} style={logoStyle}>
          Nishu Kumar
        </a>
      </motion.div>
      
      <button className="hamburger-btn" onClick={toggleMenu} aria-label="Toggle Menu">
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>
      <nav className={menuOpen ? "show-menu" : ""}>
        <ul>
          <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
          <li><a href="#skills" onClick={() => scrollToSection('skills')}>Skills</a></li>
          <li><a href="#projects" onClick={() => scrollToSection('projects')}>Projects</a></li>
          <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
          <li><a href="/Nishu_Kumar_Resume.pdf" download="Nishu_Kumar_Resume.pdf" className="download-resume">Resume</a></li>
        </ul>
      </nav>
    </header>
  );
};

// ============================================================================
// --- 2. ABOUT COMPONENT ---
// ============================================================================
// ============================================================================
// --- 2. ABOUT COMPONENT (WITH TYPING ANIMATION) ---
// ============================================================================
const About = () => (
  <section id="about" className="page-container">
    <motion.img
      src="/media/images/my dhimprapur img.jpg"
      alt="Nishu Kumar"
      className="profile-image"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    />
    <motion.h1
      className="page-title"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      Hello, I'm <span className="highlight">Nishu Kumar</span>.
    </motion.h1>
    
    {/* --- AUTOMATED TYPING SUBTITLE --- */}
    <TypeAnimation
      sequence={[
        'Software Engineer',
        2000, // Waits 2s
        'Full-Stack Developer',
        2000, // Waits 2s
        'Problem Solver',
        2000, // Waits 2s
        'Quick Learner',
        2000,
      ]}
      wrapper="h2"
      speed={50}
      className="page-subtitle"
      repeat={Infinity}
    />
    
    <motion.div
  className="about-content"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5, delay: 0.6 }}
>
  <p>
    I'm a dedicated and aspiring software developer currently pursuing my degree at <strong>Jai Narain College of Technology, Bhopal</strong>. My journey is fueled by a passion for solving complex problems and building efficient, real-world applications.
  </p>
  <p>
    My foundation in cybersecurity is strengthened by a <span className="highlight">Network Security Associate certification from Fortinet</span>. My core strengths include <strong>Core Java, OOPs, SQL, and Web Development</strong>, and I am always eager to learn new technologies and grow as a software professional.
  </p>
</motion.div>
  </section>
);

// ============================================================================
// --- 3. SKILLS COMPONENT ---
// ============================================================================
const Skills = () => {
    const skillsData = [
    { category: "Programming Languages", items: [ { icon: <FaJava />, name: "Java" }, { icon: <SiCplusplus />, name: "C++" } ]},
    { category: "Frontend", items: [ { icon: <FaReact />, name: "React.js" }, { icon: <SiRedux />, name: "Redux" }, { icon: <FaHtml5 />, name: "HTML" }, { icon: <FaCss3Alt />, name: "CSS" }, { icon: <SiTailwindcss />, name: "Tailwind" }, { icon: <FaBootstrap />, name: "Bootstrap" } ]},
    { category: "Backend", items: [ { icon: <FaNodeJs />, name: "Node.js" }, { icon: <SiExpress />, name: "Express.js" }, { icon: <SiMongodb />, name: "MongoDB" }, { icon: <SiMysql />, name: "MySQL" } ]},
    { category: "Developer Tools", items: [ { icon: <FaGit />, name: "Git" }, { icon: <FaGithub />, name: "GitHub" }, { icon: <SiVscodium />, name: "VS Code" } ]}
  ];

  return (
    <section id="skills" className="page-container">
      <h1 className="section-title">My Technical Skills</h1>
      <div className="skills-grid">
        {skillsData.map(skillCat => (
          <motion.div key={skillCat.category} className="skill-card" whileHover={{ y: -10 }}>
            <h2 className="skill-category">{skillCat.category}</h2>
            <ul className="skill-list">
              {skillCat.items.map(skill => (
                <li key={skill.name} className="skill-item">
                  <span className="skill-icon">{skill.icon}</span>
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};


// ============================================================================
// --- 4. PROJECTS COMPONENT (Placeholder) ---
// ============================================================================
// --- 4. PROJECTS COMPONENT (COMPACT BOX STYLE) ---
// ============================================================================
// ============================================================================
// --- 4. PROJECTS COMPONENT (BOX STYLE WITH IMAGES) ---
// ============================================================================
const Projects = () => {
  const projectData = [
    {
      title: "Urban Waste Control",
      image: "/media/images/Screenshot_26-10-2024_3136_localhost.jpeg", // Add image path
      description: "A smart waste management platform to optimize collection routes.",
      tech: [ "Node.js", "Express", "MongoDB" ],
      github: "https://github.com/Nishukr/Urban-waste-control",
    },
    {
      title: "Instock",
      image: "/media/images/Screenshot (137).1.png", // Add image path
      description: "A full-stack inventory management system to track stock levels.",
      tech: [ "React", "Redux", "Tailwind CSS" ],
      github: "https://github.com/Nishukr/instocknew",
    },
    {
      title: "Portfolio Website",
      image: "/media/images/your-portfolio-image.png", // Add a placeholder image
      description: "My personal portfolio built with a modern, single-page layout.",
      tech: [ "React", "Framer Motion", "CSS" ],
      github: "https://github.com/your-repo/portfolio",
    },
    {
      title: "E-commerce API",
      image: "/media/images/your-api-image.png", // Add a placeholder image
      description: "A RESTful API for an e-commerce platform with user authentication.",
      tech: [ "Java", "Spring Boot", "MySQL" ],
      github: "https://github.com/your-repo/ecommerce-api",
    },
  ];

  return (
    <section id="projects" className="page-container">
      <h1 className="section-title">My Projects</h1>
      <div className="projects-grid">
        {projectData.map(p => (
          <motion.div key={p.title} className="project-card" whileHover={{ y: -8 }}>
            {/* Project Image */}
            <div className="project-image-container">
              <img src={p.image} alt={`${p.title} preview`} className="project-image" />
            </div>
            
            {/* Project Content */}
            <div className="project-content">
              <div className="project-header">
                <h3 className="project-title">{p.title}</h3>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-github-link">
                  <FaGithub />
                </a>
              </div>
              <p className="project-description">{p.description}</p>
              <ul className="project-tech-list">
                {p.tech.map((techItem) => (
                  <li key={techItem}>{techItem}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// ============================================================================
// --- 5. CONTACT COMPONENT ---
// ============================================================================
const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is where you would integrate a service like EmailJS
    // For now, we'll just simulate a success message
    setStatus('✅ Message sent successfully!');
    e.target.reset();
  };

  return (
    <section id="contact" className="page-container">
      <h1 className="section-title">Get In Touch</h1>
      <p className="contact-info">Have a question or want to work together? Feel free to reach out!</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
        {status && <p className="contact-status">{status}</p>}
      </form>
    </section>
  );
};


// ============================================================================
// --- 6. FOOTER COMPONENT ---
// ============================================================================
const Footer = () => (
  <footer className="footer">
    <div className="social-media">
      <a href="https://github.com/Nishukr" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
      <a href="https://www.linkedin.com/in/nishu-kumar-114bb5256" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
      <a href="https://x.com/kr_Nishu_09" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaXTwitter /></a>
      
    </div>
    <p className="footer-text">© {new Date().getFullYear()} Nishu Kumar. Designed & Built with React.</p>
  </footer>
);


// ============================================================================
// --- MAIN APP ---
// ============================================================================
function App() {
  return (
    <>
      <div id="home"></div>
      <Header />
      <main>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;