import { Link } from 'react-router-dom';

const educationData = [
  {
    degree: 'Bachelor’s in Applied Sciences (Computing & Technology)',
    badge: 'Ongoing',
    institution: 'Karachi University (KU)',
    period: 'Jan 2025 — Jan 2029',
    points: [
      'Studying core concepts of Computing, Software Engineering and Modern Technologies',
      'Focused on programming, system design, databases, and algorithms',
      'Actively working on academic and practical projects',
    ],
  },
  {
    degree: 'Advanced Diploma in Software Engineering',
    badge: 'Completed',
    institution: 'Aptech Learning Pakistan',
    period: '2023 — 2025',
    points: [
      'Completed Software Development, Web & Mobile App Development',
      'Worked on real‑world projects using modern technologies',
      'Built strong foundation in full‑stack development',
    ],
  },
  {
    degree: 'Intermediate in Computer Science',
    badge: 'Completed',
    institution: 'Govt College',
    period: 'Completed in 2023',
    points: [
      'Learned fundamentals of programming, databases, and networking',
      'Developed strong interest in web development and software engineering',
    ],
  },
];

export default function Education() {
  return (
    <div className="page-wrapper">
      <span className="section-label">// education.path</span>
      <h1 className="page-title">Education</h1>
      <hr className="page-divider" />

      {educationData.map((edu, i) => (
        <div className={`card fade-up delay-${i + 1}`} key={edu.degree} style={{ borderLeft: `6px solid var(--teal)` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '16px' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--navy)' }}>{edu.degree}</h2>
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{edu.institution} · {edu.period}</p>
            </div>
            <span style={{
              background: edu.badge === 'Ongoing' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(86, 124, 141, 0.15)',
              border: '1px solid var(--teal)',
              color: 'var(--navy)',
              borderRadius: '40px',
              padding: '4px 16px',
              fontSize: '0.8rem',
              fontFamily: 'JetBrains Mono, monospace',
            }}>
              {edu.badge}
            </span>
          </div>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
            {edu.points.map((p, idx) => <li key={idx} style={{ marginBottom: '0.5rem' }}>{p}</li>)}
          </ul>
        </div>
      ))}

      <Link to="/" className="back-btn">← Back to Home</Link>
      <footer className="footer">© 2025 Tayyaba Rehan · All rights reserved</footer>
    </div>
  );
}