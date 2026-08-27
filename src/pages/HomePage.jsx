import { Link } from 'react-router-dom';
const projectSections = [
  { slug: 'empowr', title: 'Empowr', subtitle: 'Building people up through tech' },
  { slug: 'open-portfolio', title: 'Open Portfolio', subtitle: 'This portfolio website' },
  { slug: 'moneylens', title: 'MoneyLens', subtitle: 'Track, visualize, grow' },
];

const experienceSections = [
  { slug: 'relevant-work-experience', title: 'Relevant Work Experience', subtitle: "Where I've worked" },
  { slug: 'leadership-experience', title: 'Leadership Experience', subtitle: 'Roles, teams, impact' },
];

const hobbies = [
  { icon: 'clock', label: 'Boxing' },
  { icon: 'travel', label: 'Travel' },
  { icon: 'code', label: 'Side Projects' },
  { icon: 'lightning', label: 'Electronics & Lighting' },
  { icon: 'book', label: 'Learning' },
];

function Icon({ type }) {
  const props = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' };

  const icons = {
    clock: (
      <svg {...props}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
    travel: (
      <svg {...props}>
        <path d="M2 16l7-2 3-7 2 1-2 6 8-2 1 3-8 2 1 5-2 1-2-5-5 2z" />
      </svg>
    ),
    code: (
      <svg {...props}>
        <path d="M8 5l-6 7 6 7M16 5l6 7-6 7" />
      </svg>
    ),
    lightning: (
      <svg {...props}>
        <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
      </svg>
    ),
    book: (
      <svg {...props}>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V4a2 2 0 00-2-2H6.5A2.5 2.5 0 004 4.5v15z" />
      </svg>
    ),
  };

  return <>{icons[type]}</>;
}

function NavLink({ href, label }) {
  return <a href={href}>{label}</a>;
}

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <nav className="navbar">
          <a href="#top" className="logo">
            <span className="logo-mark">LB</span>
            <span className="logo-text">lukebrogee.com</span>
          </a>

          <button className="nav-toggle" id="navToggle" aria-label="Toggle navigation" aria-expanded="false">
            <span />
            <span />
            <span />
          </button>

          <ul className="nav-links" id="navLinks">
            <li><NavLink href="#about" label="About" /></li>
            <li><NavLink href="#projects" label="Projects" /></li>
            <li><NavLink href="#experience" label="Experience" /></li>
            <li><NavLink href="#free-time" label="Free Time" /></li>
            <li><NavLink href="#contact" label="Contact" /></li>
          </ul>

          <a href="#contact" className="btn btn-primary nav-cta">Contact Me</a>
        </nav>
      </header>

      <main>
        <section id="top" className="hero" aria-labelledby="hero-heading">
          <div className="hero-content">
            <div className="hero-copy">
              <h1 id="hero-heading">Luke Brogee</h1>
              <a className="hero-link" href="#top">lukebrogee.com</a>
              <p className="hero-role">Computer Science Student &bull; Software Developer &bull; Builder</p>
              <p id="about" className="hero-description">
                I build thoughtful software that solves real problems. I'm passionate about
                clean code, intuitive design, and continuous learning.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">View Projects</a>
                <a href="#contact" className="btn btn-secondary">Contact Me</a>
              </div>
            </div>

            <div className="hero-visual">
              <img src="/headshot.jpg" alt="Luke Brogee portrait" className="hero-headshot" />
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="section-heading">Projects</h2>
          <div className="card-grid">
            {projectSections.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="card">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-subtitle">{project.subtitle}</p>
                <span className="card-arrow" aria-hidden="true">&#8594;</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="experience" className="section section-alt">
          <h2 className="section-heading">Experience</h2>
          <div className="card-grid card-grid-two">
            {experienceSections.map((item) => (
              <Link key={item.slug} to={`/projects/${item.slug}`} className="card">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-subtitle">{item.subtitle}</p>
                <span className="card-arrow" aria-hidden="true">&#8594;</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="free-time" className="section free-time">
          <h2 className="section-heading">What I Do In My Free Time</h2>
          <p className="section-subtext">
            Outside of work and school, random stuff like rebuilding Blizzard wink lights,
            staying active, and tinkering on ideas of my own keeps me busy.
          </p>
          <ul className="hobby-list">
            {hobbies.map((hobby) => (
              <li key={hobby.label} className="hobby-item">
                <svg className="hobby-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <Icon type={hobby.icon} />
                </svg>
                <span>{hobby.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <p>&copy; 2026 Luke Brogee. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.98 3.24 9.2 7.73 10.7.56.1.77-.24.77-.54v-2c-3.15.69-3.81-1.35-3.81-1.35-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.68.08-.68 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.95.1-.73.4-1.24.72-1.53-2.52-.29-5.16-1.26-5.16-5.6 0-1.24.44-2.25 1.16-3.04-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.11 1.16a10.8 10.8 0 015.66 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.56.23 2.71.11 3 .72.79 1.16 1.8 1.16 3.04 0 4.35-2.65 5.31-5.17 5.59.41.35.77 1.04.77 2.1v3.11c0 .3.21.65.78.54A11.03 11.03 0 0023.02 11.5C23.02 5.24 18.27.5 12 .5z" /></svg>
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V21h3.38V8.5zM5.25 3a1.95 1.95 0 100 3.9 1.95 1.95 0 000-3.9zM21 21h-3.38v-6.4c0-1.53-.03-3.5-2.13-3.5-2.13 0-2.46 1.66-2.46 3.39V21H9.65V8.5h3.24v1.71h.05c.45-.86 1.56-1.77 3.21-1.77 3.43 0 4.06 2.26 4.06 5.2V21z" /></svg>
          </a>
          <a href="mailto:hello@lukebrogee.com" aria-label="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 6l10 7 10-7" /></svg>
          </a>
        </div>
      </footer>
    </>
  );
}
