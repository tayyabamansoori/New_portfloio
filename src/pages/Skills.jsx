import { Link } from 'react-router-dom';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: '{ }',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'PHP', 'Dart'],
  },
  {
    title: 'Frontend Development',
    icon: '< />',
    skills: ['React', 'Vite', 'Angular', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    title: 'Mobile Development',
    icon: '📱',
    skills: ['Flutter'],
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    skills: ['Node.js', 'Express.js', '.NET Core', 'ASP.NET MVC', 'Laravel', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: '[ ]',
    skills: ['MySQL', 'MongoDB', 'MongoDB Atlas', 'Firebase', 'SQL Server'],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    skills: ['Git', 'GitHub', 'Postman', 'Figma', 'VS Code', 'Visual Studio', 'IntelliJ'],
  },
  {
    title: 'Data & AI',
    icon: '🧠',
    skills: ['Pandas', 'Jupyter Notebook', 'Tableau', 'OpenAI Whisper', 'Gemini API', 'gTTS'],
  },
];

export default function Skills() {
  return (
    <div className="page-wrapper">
      <span className="section-label">// skills.stack</span>
      <h1 className="page-title">Tech Stack</h1>
      <hr className="page-divider" />

      {skillCategories.map((cat, i) => (
        <div className={`card fade-up delay-${i + 1}`} key={cat.title}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: '16px',
              background: 'rgba(86, 124, 141, 0.15)',
              border: '1px solid rgba(86, 124, 141, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '1.1rem',
              color: 'var(--teal)',
            }}>
              {cat.icon}
            </div>
            <h2 style={{ fontSize: '1.6rem', margin: 0, color: 'var(--navy)' }}>{cat.title}</h2>
          </div>
          <div className="tags">
            {cat.skills.map(skill => (
              <span key={skill} className="tag">{skill}</span>
            ))}
          </div>
        </div>
      ))}

      <Link to="/" className="back-btn">← Back to Home</Link>
      <footer className="footer">© 2025 Tayyaba Rehan · All rights reserved</footer>
    </div>
  );
}