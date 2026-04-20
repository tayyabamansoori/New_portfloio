import { Link } from 'react-router-dom';
import './Projects.css';

const projects = [
  {
    id: '01',
    title: 'Hotel Booking Website',
    subtitle: 'Admin & User Panel',
    description: 'Developed a full‑stack hotel booking platform with separate Admin and User dashboards. The system allows hotel management, booking control, and user reservations.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '02',
    title: 'Movie Streaming Website',
    subtitle: 'CRUD Platform',
    description: 'Built a dynamic movie streaming platform with full CRUD functionality. The system supports content management and organized movie listings.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '03',
    title: 'NGO Management System',
    subtitle: 'Admin & User Portal',
    description: 'Designed and developed a complete NGO management system with dedicated Admin and User modules. It supports data management, reporting, and operational workflows.',
    tags: ['.NET', 'C#', 'SQL Server'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '04',
    title: 'Expense Tracker App',
    subtitle: 'Mobile Finance Manager',
    description: 'Developed a mobile application to track and categorize personal expenses with real‑time data synchronization using Firebase.',
    tags: ['Flutter', 'Firebase'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '05',
    title: 'TripBudgeter App',
    subtitle: 'Travel Budget Planner',
    description: 'Built a cross‑platform travel budgeting application with trip planning and expense tracking features.',
    tags: ['Flutter', 'Firebase'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '06',
    title: 'Laptop Harbour',
    subtitle: 'E‑Commerce App',
    description: 'Developed a modern e‑commerce application for tech products with search, wishlist, and checkout functionality.',
    tags: ['Flutter', 'Firebase'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '07',
    title: 'TalkToText Pro',
    subtitle: 'AI Meeting Assistant',
    description: 'Built an AI‑powered system that converts meeting audio and video into transcripts, summaries, and subtitles.',
    tags: ['Python', 'Flask', 'React.js', 'MongoDB Atlas'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '08',
    title: 'Multivox',
    subtitle: 'AI Dubbing Platform',
    description: 'Engineered an AI‑based platform for real‑time dubbing and subtitling. Integrated speech recognition and synthesis pipelines.',
    tags: ['React (Vite)', 'Flask', 'OpenAI Whisper'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '09',
    title: 'GeoSpeak',
    subtitle: 'Multilingual AI Translator',
    description: 'Developed a multilingual translation platform supporting text and image translation with conversation mode and history tracking.',
    tags: ['React (Vite)', 'Flask', 'Gemini AI'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '10',
    title: 'Hotel & Restaurant System',
    subtitle: 'MERN Stack Platform',
    description: 'Built a complete hotel and restaurant management system with booking, billing, and feedback features.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/tayyabamansoori',
  },
  {
    id: '11',
    title: 'DocuDraft Pro',
    subtitle: 'AI Document Assistant',
    description: 'Created an AI‑powered document generation tool for business proposals, contracts, and reports.',
    tags: ['AI', 'React', 'Node.js'],
    github: 'https://github.com/tayyabamansoori',
  },
];

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

export default function Projects() {
  return (
    <div className="page-wrapper">
      <span className="section-label">// featured.builds</span>
      <h1 className="page-title">Projects</h1>
      <hr className="page-divider" />

      <div className="projects-grid">
        {projects.map((project, i) => (
          <div className={`project-card fade-up delay-${(i % 5) + 1}`} key={project.id}>
            <div className="project-header">
              <span className="project-num">{project.id}</span>
              <div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="tags" style={{ marginBottom: '1.2rem' }}>
              {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            </div>
           
          </div>
        ))}
      </div>

      <Link to="/" className="back-btn">← Back to Home</Link>
      <footer className="footer">© 2025 Tayyaba Rehan · All rights reserved</footer>
    </div>
  );
}