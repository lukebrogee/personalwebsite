import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import headshotImage from '../assets/headshot.jpg';
import headerLeftImage from '../assets/header_left.png';
import headerCenterImage from '../assets/header_center.png';
import headerRightImage from '../assets/header_right.png';
import openPortfolioImage from '../assets/project_image_openportfolio.png';
import moneyLensImage from '../assets/project_image_moneylens.png';
import empowrImage from '../assets/project_image_empowr.png';
import blizzardLightsImage from '../assets/project_image_blizzardlights.png';
// JPG converted from project_image_flight_radar.HEIC (browsers other than Safari can't show HEIC).
import flightRadarImage from '../assets/project_image_flight_radar.jpg';
import homeServerImage from '../assets/project_image_home_server.png';
import siemensLogo from '../assets/siemenssoftware_logo.jpg';
import fishbowlLogo from '../assets/fishbowl-logo.jpg';
import piKappaPhiLogo from '../assets/pikappaphi-logo.jpg';
import ucLogo from '../assets/oasis-certificate-image.jpg';
import microsoftLogo from '../assets/microsoft-certificate-image.jpg';
import boxingImage from '../assets/boxing_image.png';
import scubaImage from '../assets/scuba_image.png';
import hikingImage from '../assets/hiking_image.png';
import fraternityImage from '../assets/fraternity_image.png';

// Shown as a wide card above the groups. It spans hardware and software, so it sits in neither.
const featuredProject = { slug: 'at-home-server', title: 'At Home Server', image: homeServerImage };

// Project images live in src/assets/ — import them above and set `image`.
const projectGroups = [
  {
    heading: 'Software',
    projects: [
      { slug: 'open-portfolio', title: 'OpenPortfolio', image: openPortfolioImage },
      { slug: 'moneylens', title: 'MoneyLens', image: moneyLensImage },
      { slug: 'empowr', title: 'Empowr', image: empowrImage },
    ],
  },
  {
    heading: 'Hardware',
    projects: [
      { slug: 'ads-b-flight-radar', title: 'Real-Time ADS\u2011B Flight Radar Display', image: flightRadarImage },
      { slug: 'dmx-stage-lighting', title: 'DMX Stage Lighting Rebuild & Control System', image: blizzardLightsImage },
    ],
  },
];

// `logo` is optional: import an image from src/assets/ and set it, or leave null for an initials badge.
// `dates` takes one or more ranges (e.g. separate co-op terms at the same company).
// `roles` is optional: use it instead of `name` to show promotions within one organization.
const experienceGroups = [
  {
    heading: 'Work Experience',
    entries: [
      {
        name: 'Software Engineer Co-op',
        organization: 'Siemens Digital Industries Software',
        location: 'Milford, OH',
        logo: siemensLogo,
        dates: [
          { start: 'May 2026', end: 'Aug 2026' },
          { start: 'Aug 2025', end: 'Dec 2025' },
          { start: 'Jan 2025', end: 'May 2025' },
        ],
        description: [
          'Contributed to the Siemens NX CAD software (C/C++) by implementing new features and resolving customer-reported issues.',
          'Learned and applied Golang to develop internal tools and executables that streamlined workflows for developers and teams.',
          'Collaborated with the Teamcenter Integration team to enhance customer-facing solutions and assist in debugging efforts across cross-functional teams.',
        ],
      },
      {
        organization: 'Fishbowl at the Banks',
        location: 'Cincinnati, OH',
        logo: fishbowlLogo,
        dates: [{ start: 'May 2023', end: 'Present' }],
        // Role progression at the same company, newest first. When `roles` is set,
        // the card title becomes the organization and these are listed underneath.
        roles: [
          { title: 'Manager, Head of Security', start: 'Sep 2024', end: 'Present' },
          { title: 'Barback, Inventory & Deliveries', start: 'Jun 2024', end: 'Sep 2024' },
          { title: 'Barback', start: 'Dec 2023', end: 'Jun 2024' },
          { title: 'Cook', start: 'May 2023', end: 'Dec 2023' },
        ],
        description: [
          'Managed and maintained a weekly inventory exceeding $35,000 in value, ensuring optimal stock levels and cost efficiency.',
          'Trained and mentored staff in kitchen, bar, and security operations, improving overall team performance and workflow.',
          'Partnered with cross-functional management teams to enhance bar offerings and operational strategies.',
        ],
      },
    ],
  },
  {
    heading: 'Leadership Experience',
    entries: [
      {
        name: 'President',
        organization: 'Pi Kappa Phi',
        location: '',
        logo: piKappaPhiLogo,
        dates: [{ start: 'Nov 2025', end: 'Nov 2026' }],
        description: [
          'Led and managed a chapter of 80+ members, overseeing executive board operations, strategic planning, and chapter-wide initiatives.',
          'Served as the primary liaison between the chapter, university administration, alumni advisors, and national headquarters.',
          'Chaired weekly executive board and chapter meetings, setting agendas and ensuring follow-through on action items.',
        ],
      },
      {
        name: 'Treasurer',
        organization: 'Pi Kappa Phi',
        location: '',
        logo: piKappaPhiLogo,
        dates: [{ start: 'Nov 2023', end: 'Nov 2024' }],
        description: [
          "Managed the chapter's $140,000+ yearly budget and expenses, ensuring fiscal responsibility and transparency.",
          'Rebuilt chapter finances by eliminating $30,000 in debt and unpaid dues, increasing reserves from approximately $1,000 to $28,000 and achieving a debt-free financial position by the end of my term.',
          'Developed strong interpersonal skills by conducting difficult conversations with members to drive accountability and long-term organizational success.',
        ],
      },
    ],
  },
];

function initials(name) {
  return name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

function ExperienceTimeline({ entries }) {
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={`${entry.organization}-${entry.name ?? 'roles'}`} className="timeline-item">
          <div className="timeline-logo">
            {entry.logo ? (
              <img src={entry.logo} alt={`${entry.organization} logo`} />
            ) : (
              <span aria-hidden="true">{initials(entry.organization)}</span>
            )}
          </div>
          <div className="timeline-content">
            <div className="timeline-header">
              {entry.roles ? (
                <div>
                  <h4 className="timeline-name">{entry.organization}</h4>
                  {entry.location && <p className="timeline-org timeline-location">{entry.location}</p>}
                </div>
              ) : (
                <div>
                  <h4 className="timeline-name">{entry.name}</h4>
                  <p className="timeline-org">
                    {entry.organization}
                    {entry.location && <span className="timeline-location"> &middot; {entry.location}</span>}
                  </p>
                </div>
              )}
              <ul className="timeline-dates">
                {entry.dates.map((range) => (
                  <li key={`${range.start}-${range.end}`} className="timeline-date">
                    {range.start} &ndash; {range.end}
                  </li>
                ))}
              </ul>
            </div>
            {entry.roles && (
              <ol className="timeline-roles">
                {entry.roles.map((role, index) => (
                  <li key={`${role.title}-${role.start}`} className={`timeline-role${index === 0 ? ' is-current' : ''}`}>
                    <span className="timeline-role-title">{role.title}</span>
                    <span className="timeline-role-dates">
                      {role.start} &ndash; {role.end}
                    </span>
                  </li>
                ))}
              </ol>
            )}
            <ul className="timeline-description">
              {entry.description.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

// `logo`: image from src/assets/. `issuer`, `date` and `link` (a URL to verify the
// credential) are optional and only shown when set.
const certifications = [
  {
    name: 'Oasis Rapid Certification by Intel',
    issuer: 'University of Cincinnati',
    logo: ucLogo,
    date: null,
    link: null,
    points: [
      'Experienced hands-on work in a cleanroom facility polishing, doping, using photolithography, and etching silicon wafers.',
      'Studied material on integrated circuit fabrication, chemical safety protocols, and professional skills needed for the cleanroom.',
    ],
  },
  {
    name: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    logo: microsoftLogo,
    date: null,
    link: null,
    points: [
      'Learned foundational knowledge of cloud concepts, core Azure services, and Azure management.',
      'Experienced hands-on sandbox modules in cloud storage, virtual machines and desktops, and Azure CLI/PowerShell.',
    ],
  },
];

// PLACEHOLDER DESCRIPTIONS — rewrite these in your own words.
// `image`: import a wide (landscape) photo from src/assets/ and set it, or leave null.
const freeTimeItems = [
  {
    title: 'Amateur Boxing',
    image: boxingImage,
    description:
      'To keep myself active, I train in boxing and MMA. My first boxing match was in October 2026, and I continue to better my skills.',
  },
  {
    title: 'Scuba Diving',
    image: scubaImage,
    description:
      "I became a certified scuba diver in 2019. I've dived in various locations and love exploring underwater environments. Another way to keep myself active.",
  },
  {
    title: 'Hiking & Camping',
    image: hikingImage,
    description:
      'Since Scouts, I have enjoyed hiking and camping. I\'ve been to multiple national parks and forests across the country trying to hit as many as I can.',
  },
  {
    title: 'Fraternity',
    image: fraternityImage,
    description:
      "Pi Kappa Phi has been a big part of my college experience, from the friendships and brotherhood to the service and events we put on together.",
  },
];


export default function HomePage() {

  return (
    <>
      <header id="top" className="hero-banner">
        {/* Photos stay pinned in place while the name scrolls up over them */}
        <div className="hero-photos" aria-hidden="true">
          <img src={headerLeftImage} alt="" className="hero-photo hero-photo-left" />
          <img src={headerCenterImage} alt="" className="hero-photo hero-photo-center" />
          <img src={headerRightImage} alt="" className="hero-photo hero-photo-right" />
        </div>
        <div className="hero-banner-inner">
          <h1 className="hero-name">Luke Brogee</h1>
          <p className="hero-role">Software Developer</p>
        </div>
      </header>

      <main>
        <section id="about" className="hero" aria-label="About me">
          <div className="hero-content">
            <div className="hero-visual">
              <img src={headshotImage} alt="Luke Brogee portrait" className="hero-headshot" />
            </div>

            <div className="hero-copy">
              <h2 className="hero-about-heading">About Me</h2>
              <p className="hero-description">
                Undergrad Computer Science student at the University of Cincinnati, learning and developing my skills in software development.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">View Projects</a>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="section-heading">Projects</h2>
          <Link to={`/projects/${featuredProject.slug}`} className="featured-card">
            <div className="featured-card-text">
              <p className="project-card-year">
                {projects[featuredProject.slug].category} &middot; {projects[featuredProject.slug].year}
              </p>
              <h3 className="project-card-title">{featuredProject.title}</h3>
              <span className="featured-card-cta" aria-hidden="true">
                View project <span className="project-card-cta-arrow">→</span>
              </span>
            </div>
            <div className="featured-card-media">
              <img src={featuredProject.image} alt="" className="project-card-image" />
            </div>
          </Link>
          {projectGroups.map((group) => (
            <div key={group.heading} className="project-group">
              <h3 className="project-group-heading">{group.heading}</h3>
              <div className="card-grid">
                {group.projects.map((project) => (
                  <Link key={project.slug} to={`/projects/${project.slug}`} className="project-card">
                    {project.image && (
                      <img src={project.image} alt="" className="project-card-image" loading="lazy" />
                    )}
                    <span className="project-card-cta" aria-hidden="true">
                      View project <span className="project-card-cta-arrow">→</span>
                    </span>
                    <div className="project-card-overlay">
                      {projects[project.slug]?.year && (
                        <p className="project-card-year">{projects[project.slug].year}</p>
                      )}
                      <h4 className="project-card-title">{project.title}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="experience" className="section section-alt">
          <h2 className="section-heading">Experience</h2>
          <div className="experience-groups">
            {experienceGroups.map((group) => (
              <div key={group.heading} className="experience-group">
                <h3 className="project-group-heading">{group.heading}</h3>
                <ExperienceTimeline entries={group.entries} />
              </div>
            ))}
          </div>
        </section>

        <section id="certifications" className="section">
          <h2 className="section-heading">Certifications</h2>
          <div className="cert-grid">
            {certifications.map((cert) => (
              <article key={cert.name} className="cert-card">
                <div className="cert-header">
                  <img src={cert.logo} alt={`${cert.issuer ?? cert.name} logo`} className="cert-logo" />
                  <div>
                    <h3 className="cert-name">{cert.name}</h3>
                    {(cert.issuer || cert.date) && (
                      <p className="cert-meta">
                        {[cert.issuer, cert.date].filter(Boolean).join(' \u00b7 ')}
                      </p>
                    )}
                  </div>
                </div>
                <ul className="cert-points">
                  {cert.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {cert.link && (
                  <a href={cert.link} className="cert-link" target="_blank" rel="noopener noreferrer">
                    Verify credential &rarr;
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="free-time" className="section section-alt free-time">
          <h2 className="section-heading">What I Do In My Free Time</h2>
          <div className="free-time-list">
            {freeTimeItems.map((item, index) => (
              <article
                key={item.title}
                className={`free-time-row${index % 2 === 1 ? ' is-reversed' : ''}`}
              >
                <div className="free-time-media">
                  {item.image && <img src={item.image} alt={item.title} loading="lazy" />}
                </div>
                <div className="free-time-text">
                  <h3 className="free-time-title">{item.title}</h3>
                  <p className="free-time-description">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <p>&copy; 2026 Luke Brogee. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/lukebrogee/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V21h3.38V8.5zM5.25 3a1.95 1.95 0 100 3.9 1.95 1.95 0 000-3.9zM21 21h-3.38v-6.4c0-1.53-.03-3.5-2.13-3.5-2.13 0-2.46 1.66-2.46 3.39V21H9.65V8.5h3.24v1.71h.05c.45-.86 1.56-1.77 3.21-1.77 3.43 0 4.06 2.26 4.06 5.2V21z" /></svg>
          </a>
          <a href="mailto:lukebrogee@gmail.com" aria-label="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 6l10 7 10-7" /></svg>
          </a>
        </div>
      </footer>
    </>
  );
}
