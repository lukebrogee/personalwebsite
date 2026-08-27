import { Link, useParams } from 'react-router-dom';

const projectContent = {
  empowr: {
    title: 'Empowr',
    description: 'Empowr is a concept project focused on helping people build confidence and skills through accessible technology experiences.',
  },
  'open-portfolio': {
    title: 'Open Portfolio',
    description: 'This portfolio website is a lightweight, personal showcase for projects, background, and interests built with a clean modern frontend.',
  },
  moneylens: {
    title: 'MoneyLens',
    description: 'MoneyLens is a financial tracking and insight concept designed to help users understand spending patterns and improve decision-making.',
  },
  'relevant-work-experience': {
    title: 'Relevant Work Experience',
    description: 'This page highlights the practical experience, technical problem-solving, and collaboration work that shaped my development journey.',
  },
  'leadership-experience': {
    title: 'Leadership Experience',
    description: 'A look at the leadership roles, team impact, and initiative-driven work that helped me grow as a builder and collaborator.',
  },
};

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const content = projectContent[slug] ?? {
    title: 'Project',
    description: 'Details for this project will be added here soon.',
  };

  return (
    <main className="project-page">
      <div className="project-detail">
        <Link to="/" className="project-back-link">&larr; Back to home</Link>
        <h1>{content.title}</h1>
        <div className="project-body">
          <p>{content.description}</p>
          <p>
            This section is intentionally lightweight for now while the site structure and route setup are being established.
          </p>
        </div>
      </div>
    </main>
  );
}
