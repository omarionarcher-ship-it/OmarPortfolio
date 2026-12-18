import "./App.css";
import ContactForm from "./ContactForm";

function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "Java",
    "SQL",
  ];

  const projects = [
    {
      title: "Student Task Manager",
      description:
        "A web application that helps students organize assignments, create tasks, update their progress, and manage their schoolwork.",
      technologies: "React, Node.js, Express, MongoDB",
    },
    {
      title: "Weather Data Pipeline",
      description:
        "A data project combining weather information from different sources to organize and analyze weather data.",
      technologies: "Python, APIs, Data Processing",
    },
    {
      title: "Personal Portfolio",
      description:
        "A personal website showcasing my background, technical skills, and software development projects.",
      technologies: "React, JavaScript, CSS",
    },
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="logo">
          OA<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="intro">HELLO, MY NAME IS</p>

            <h1>Omar Archer</h1>

            <h2>
              Artificial Intelligence & Software Engineering Student
            </h2>

            <p className="hero-description">
              Welcome to my personal portfolio! I'm currently studying
              Artificial Intelligence – Software Engineering Technology
              at Centennial College. I enjoy learning new technologies,
              programming, and building applications that solve problems.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                View My Projects
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>
          </div>

          <div className="profile-card">
            <div className="avatar">OA</div>
            <h3>Omar Archer</h3>
            <p>Software Engineering Student</p>
            <span>Learning • Building • Growing</span>
          </div>
        </section>

        <section id="about" className="section about-section">
          <h2>About Me</h2>
          <div className="underline"></div>

          <p>
            My name is Omar Archer, and I'm a student at Centennial College
            studying Artificial Intelligence – Software Engineering
            Technology.
          </p>

          <p>
            Throughout my program, I've gained experience using different
            programming languages, databases, and web development tools.
            I've worked on projects involving frontend development,
            backend APIs, databases, and data processing.
          </p>

          <p>
            My goal is to continue improving my programming skills,
            gain more experience building real applications, and
            prepare for a career in technology.
          </p>
        </section>

        <section id="skills" className="section skills-section">
          <h2>Technical Skills</h2>
          <div className="underline"></div>

          <p className="section-description">
            Here are some of the technologies and programming languages
            I've been learning and working with.
          </p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <h2>My Projects</h2>
          <div className="underline"></div>

          <p className="section-description">
            These are some projects I've worked on while developing
            my technical skills.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-icon">{"</>"}</div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <h2>Contact Me</h2>
          <div className="underline"></div>

          <p>
            Thanks for visiting my portfolio!
          </p>

          <p>
            I'm always interested in learning more about software
            development and improving my programming skills.
          </p>

          <p>
            You can connect with me through my professional profiles
            or contact information.
          </p>
          <ContactForm />
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Omar Archer. All Rights Reserved.</p>
        <p>Built with React</p>
      </footer>
    </div>
  );
}

export default App;