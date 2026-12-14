import './App.css'

import marieHome from './assets/projects/marie-s-interior-home.png'

const projects = [
  {
    number: '01',
    title: 'Marie S. Interiors',
    category: 'Frontend Development',
    description:
      'A responsive interior design application featuring an inspiration gallery, room designer, project management, and design services.',
    tech: ['React', 'JavaScript', 'Vite', 'CSS', 'Unsplash API'],
    github: 'https://github.com/sierraelery8/marie-s-interiors',
    demo: 'https://marie-s-interiors-seven.vercel.app/',
    image: marieHome,
  },
  {
    number: '02',
    title: 'Total Salary in Org Chart',
    category: 'Algorithms & Problem Solving',
    description:
      'A JavaScript coding solution that uses recursion to calculate the total salaries of employees across multiple levels of an organization chart. Includes test cases, pseudocode, and time and space complexity analysis.',
    tech: ['JavaScript', 'Recursion', 'Nested Data Structures', 'Algorithm Analysis'],
    leetcode: 'https://leetcode.com/playground/MQgx7Jkr/',
    image: null,
  },
  {
    number: '03',
    title: 'Plant Care Tracker API',
    category: 'Backend Development',
    description:
      'A backend application designed to manage plant care information, user accounts, and plant tracking.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'JWT'],
    github: 'https://github.com/sierraelery8/Final-Project-Part-1-MVP-SE',
    demo: 'https://final-project-part-1-mvp-se-1.onrender.com',
    image: null,
  },
]

const skills = [
  {
    category: 'Languages',
    items: ['JavaScript', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    category: 'Frontend Development',
    items: ['React', 'Vite', 'React Router', 'Responsive Design'],
  },
  {
    category: 'Backend Development',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    category: 'Databases & Tools',
    items: ['PostgreSQL', 'SQLite', 'Sequelize', 'Git', 'GitHub', 'Postman', 'Jest'],
  },
]

function App() {
  return (
    <>
      <header className="navbar">
        <a href="#home" className="logo">SE<span>.</span></a>

        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">Let's Connect ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span></span> COMPUTER SCIENCE · DATA ANALYTICS
            </p>

            <h1>Hello, I'm <br /><span>Sierra Elery.</span></h1>

            <p className="hero-description">
              Building thoughtful digital experiences through creative
              problem-solving, software development, and a passion for technology.
            </p>

<div className="hero-buttons">
  <a href="#projects" className="primary-button">
    Explore My Work ↗
  </a>

  <a href="/SE_Portfolio_Resume.pdf" download className="secondary-button">
    Download Resume ↓
  </a>
</div>

            <div className="hero-location">⌖ Louisville, Kentucky</div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>PORTFOLIO / 2026</span>
                <span>01 — 03</span>
              </div>

              <div className="visual-center">
                <div className="visual-circle">SE</div>
                <p>CREATIVE THINKING.<br />TECHNICAL SOLUTIONS.</p>
              </div>

              <div className="visual-bottom">
                <span>DEVELOPING WITH PURPOSE</span>
                <span>✳</span>
              </div>
            </div>

            <div className="floating-note">Curiosity meets code.</div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-label">01 / ABOUT ME</div>

          <div className="about-content">
            <h2>Technology with a <span>creative perspective.</span></h2>

            <div>
              <p>
                I'm a Computer Science – Data Analytics student at
                Centenary University with an interest in building practical,
                user-friendly digital experiences.
              </p>

              <p>
                My experience spans frontend development, backend applications,
                databases, and API integration. I enjoy taking ideas from
                concept to implementation and learning something new along the way.
              </p>

              <p>
                My background in financial operations has also helped me develop
                strong attention to detail, organization, and problem-solving
                skills that I bring into my technical work.
              </p>
            </div>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-label">02 / SELECTED WORK</div>

          <div className="section-heading">
            <h2>Projects I've <span>built.</span></h2>
            <p>
              A selection of academic and personal projects that reflect
              my growing experience in software development.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                {project.image ? (
                  <a
                    href={project.image}
                    target="_blank"
                    rel="noreferrer"
                    className="project-preview"
                    aria-label={`View ${project.title} screenshot`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                    />
                    <span>View screenshot ↗</span>
                  </a>
                ) : (
                  <div className="project-art">
                    <span className="project-number">
                      {project.number} / 03
                    </span>
                    <div className="project-art-symbol">⌘</div>
                    <span className="project-art-label">
                      {project.category}
                    </span>
                  </div>
                )}

                <div className="project-info">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="tech-list">
                    {project.tech.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub Repository ↗
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo ↗
                      </a>
                    )}

                    {project.leetcode && (
                      <a
                        href={project.leetcode}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View LeetCode Solution ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-label">03 / TECHNICAL SKILLS</div>

          <div className="section-heading">
            <h2>My technical <span>toolkit.</span></h2>
            <p>
              Technologies and tools I've worked with through coursework and projects.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.category}>
                <h3>{skill.category}</h3>

                <div className="skill-items">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="education section" id="education">
          <div className="section-label">04 / EDUCATION</div>

          <h2>My <span>education.</span></h2>

          <div className="education-list">
            <div className="education-item">
              <div>
                <h3>Centenary University</h3>
                <p>Computer Science – Data Analytics</p>
              </div>
              <span>August 2024 – Present</span>
            </div>

            <div className="education-item">
              <div>
                <h3>University of Louisville</h3>
                <p>Elementary Education</p>
              </div>
              <span>2020</span>
            </div>

            <div className="education-item">
              <div>
                <h3>Northern Kentucky University</h3>
                <p>Elementary Education</p>
              </div>
              <span>2018 – 2019</span>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-label">05 / GET IN TOUCH</div>

          <h2>Have a project or opportunity <span>in mind?</span></h2>

          <p>
            I'm always interested in connecting with people, exploring new
            opportunities, and continuing to grow in technology.
          </p>

          <a href="mailto:sierra.elery@gmail.com" className="primary-button">
            Get in Touch ↗
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/sierraelery8"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a href="mailto:sierra.elery@gmail.com">Email ↗</a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">SE<span>.</span></a>
        <p>© 2026 Sierra Elery. Designed and developed with purpose.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
