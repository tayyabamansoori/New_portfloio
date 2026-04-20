import { Link } from 'react-router-dom';

const milestones = [
  {
    title: 'TechWiz 5 – Mobile Development',
    role: 'Backend Developer',
    description: 'Created “Trip Budgeter,” a smart travel expense tracking app with live synchronization and cloud‑based data management.',
    skills: ['Flutter', 'Firebase'],
  },
  {
    title: 'TechWiz 6 – Generative AI',
    role: 'Backend Developer',
    description: 'Engineered a Talk‑to‑Text AI web app that converts speech into text and enables intelligent conversational interactions.',
    skills: ['React (Vite)', 'Flask', 'MongoDB Atlas'],
  },
  {
    title: 'Tech Olympics – Season 01',
    role: 'Prompt Engineering Challenge',
    description: 'Designed a comprehensive startup proposal using advanced prompt engineering, focusing on education and fintech sectors.',
    skills: ['Prompt Engineering', 'AI'],
  },
  {
    title: 'Tech Olympics – Season 02',
    role: 'Generative AI Medical Chatbot',
    description: 'Developed an AI‑driven medical chatbot with voice input, PDF export, email integration, and scalable backend.',
    skills: ['React (Vite)', 'Express.js', 'Gemini API', 'Nodemailer'],
  },
  {
    title: 'Tech Olympics – Season 03',
    role: 'Mobile App Development',
    description: 'Built a dynamic workshop registration mobile app with authentication, admin‑student modules, and real‑time dashboard.',
    skills: ['Flutter', 'Dart', 'Provider', 'MVC Architecture'],
  },
];

export default function LearningMilestones() {
  return (
    <div className="page-wrapper">
      <span className="section-label">// Innovation & Hackathons</span>
      <h1 className="page-title">Innovation & Hackathons</h1>
      <hr className="page-divider" />

      {milestones.map((item, i) => (
        <div className={`card fade-up delay-${i + 1}`} key={item.title}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--navy)' }}>{item.title}</h2>
          <p style={{ color: 'var(--teal)', fontStyle: 'italic', marginBottom: '1rem' }}>{item.role}</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{item.description}</p>
          <div className="tags">
            {item.skills.map(skill => <span key={skill} className="tag">{skill}</span>)}
          </div>
        </div>
      ))}

      <Link to="/" className="back-btn">← Back to Home</Link>
      <footer className="footer">© 2025 Tayyaba Rehan · All rights reserved</footer>
    </div>
  );
}