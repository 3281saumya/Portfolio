import { useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Smart Hospital Management System (MedManager)',
    description:
      'A full-stack hospital management system using a hybrid architecture that combined the Model View Controller (MVC) design pattern with RESTful APIs, enabling efficient handling of patient records, appointment scheduling, doctor management, and prescription workflows through a scalable and maintainable backend structure.',
    tags: ['Spring Boot', 'Java', 'MySQL','MongoDB', 'Thymeleaf', 'REST API', 'MVC'],
  },
  {
    title: 'Multiclass Ocular Disease Detection System (EyeCareAI)',
    description:
      'An 8-class ocular disease classification system using transfer learning techniques with pretrained Convolutional Neural Network (CNN) architectures, enabling accurate detection and categorization of multiple eye diseases from medical imaging datasets.',
    tags: ['Python', 'Machine Learning', 'Deep Learning', 'CNN', 'Transfer Learning', 'TensorFlow', 'Keras'],
  },
  {
    title: 'AI Powered Resume Gap Analyzer (GenieAI)---(Ongoing)',
    description:
      'AI-powered resume gap analysis system that compares candidate resumes with targeted job descriptions to identify missing technical skills, qualifications, and domain-specific competencies, helping users understand their current alignment with industry requirements',
    tags: ['Python', 'Machine Learning', 'NLP', 'Generative AI', 'Flask', 'REST API'],
  },
]

const timeline = [

]

// Experience timeline removed per user request
const skills = [
  { category: 'Languages', items: ['Java', 'Python', 'C','JavaScript'] },
  { category: 'Frontend', items: ['React', 'HTML5', 'CSS3', 'Responsive UI'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'SQL', 'MongoDB', 'Spring Boot'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code','Postman'] },
  { category: 'Core-Concepts', items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Software Engineering Principles','System Design','Problem Solving'] },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="portfolio-site">
      <header className="site-header">
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-panel" id="home">
          <div className="hero-copy">
            <span className="eyebrow">Bachelor of Technology - Information Technology</span>
            <h1>Hi, I’m Saumya Singh.</h1>
            <p>
              I'm an aspiring Software Engineer with a strong foundation in Java, Spring Boot, Data Structures & Algorithms, and System Design.I specialize in Java, Spring Boot, Data Structures & Algorithms, and System Design, with experience developing full-stack applications and AI-powered projects
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore projects
              </a>
              <a className="button button-secondary" href="#contact">
                Let&apos;s connect
              </a>
            </div>
          </div>

          <aside className="hero-panel-card">
            <p className="card-label">Current focus</p>
            <h2>Full-Stack Development and AI/ML projects</h2>
            <div className="hero-stats">
              <div>
                <strong>3+</strong>
                <span>Academic projects</span>
              </div>
              <div>
                <strong>0</strong>
                <span>Open for internships</span>
              </div>
              <div>
                <strong>3+</strong>
                <span>Certifications</span>
              </div>
            </div>
          </aside>
        </section>

        <section className="section about" id="about">
          <div className="section-header">
            <span>About me</span>
            <h2>Focused on strong fundamentals with a modern developer mindset.</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I am an Information Technology student with experience in embedded systems, software
                development, and collaborative product design. I enjoy creating applications that are
                efficient, scalable, and accessible.
              </p>
              <p>
                My projects bring together clean UI, reliable backend services, and thoughtful system
                design to solve real-world problems for students, teams, and academic research.
              </p>
              <p> I am passionate about learning new technologies, improving my coding skills, and contributing to open-source projects that make a positive impact.</p>
              <p>Focused on improving problem solving, Data Structures & Algorithms and System Design concepts</p>
              <p>Solved 400+ coding problems across various platforms</p>
            </div>
            <div className="about-highlights">
              <div className="highlight-card">
                <h3>Full-stack Development</h3>
                <p>Building web applications with modern JavaScript, REST APIs, and responsive interfaces.</p>
              </div>
              <div className="highlight-card">
                <h3>Problem Solving</h3>
                <p>Approaching complex challenges with analytical thinking and creative solutions.</p>
              </div>
              <div className="highlight-card">
                <h3>Teamwork and Leadership</h3>
                <p>Collaborating effectively in diverse teams and taking initiative to drive projects toward successful completion.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-header">
            <span>Projects</span>
            <h2>Selected work that demonstrates practical software engineering.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-meta">
                  <span>Featured project</span>
                  <strong>{project.title}</strong>
                </div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience section removed per user request */}

        <section className="section skills" id="skills">
          <div className="section-header">
            <span>Skills</span>
            <h2>Technologies and tools I use to build reliable software.</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.category} className="skill-card">
                <h3>{skill.category}</h3>
                <ul>
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-card">
            <div>
              <span>Contact</span>
              <h2>Ready to collaborate on your next software project.</h2>
              <p>
                I&apos;m available for internships, project collaborations, and engineering roles that value
                thoughtful design and reliable execution.
              </p>
              <div className="contact-links">
                <a className="button button-secondary" href="https://www.linkedin.com/in/saumya-singh-4525b7275/" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="button button-secondary" href="https://github.com/3281saumya" target="_blank" rel="noreferrer">
                  GitHub
                </a>
                  <a className="button button-secondary" href="mailto:3281saumya@gmail.com" target="_blank" rel="noreferrer">
                  Mail me: 3281saumya@gmail.com
                </a>
                <a className="button button-secondary" href="tel:8188981298">
                  Call me: 8188981298
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Saumya Singh • B.tech Information Technology student • Driven by Curiosity</p>
      </footer>
    </div>
  )
}

export default App
