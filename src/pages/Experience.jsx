import { Link } from 'react-router-dom';

const experienceData = [
  {
    title: 'Freelance Web & Mobile Developer',
    company: 'Self-Employed',
    period: '2022 — Present',
    type: 'Current',
    points: [
      'Developed responsive websites and web applications using HTML, CSS, JavaScript, and PHP.',
      'Designed and built mobile applications using Flutter and Dart.',
      'Collaborated with clients to understand requirements and deliver high‑quality solutions.',
    ],
  },
  {
    title: 'Computer Science Instructor',
    company: 'Private Institution',
    period: '2024 — Present',
    type: 'Current',
    points: [
      'Taught HTML, CSS, JavaScript, C++, and basic Python to senior students.',
      'Designed structured lesson plans, assignments, and coding exercises.',
      'Provided hands‑on training in front‑end and basic back‑end development.',
    ],
  },
  {
    title: 'Web Developer Intern',
    company: 'Aptech Learning (Project‑Based)',
    period: '2023',
    type: 'Completed',
    points: [
      'Developed a movie streaming website with CRUD functionality using PHP and SQL.',
      'Built responsive front‑end interfaces using Bootstrap, JavaScript, and CSS.',
    ],
  },
];

export default function Experience() {
  return (
    <div className="page-wrapper">
      <span className="section-label">// work.history</span>
      <h1 className="page-title">Experience</h1>
      <hr className="page-divider" />

      {experienceData.map((exp, i) => (
        <div className={`card fade-up delay-${i + 1}`} key={exp.title} style={{ borderLeft: `6px solid var(--teal)` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '16px' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--navy)' }}>{exp.title}</h2>
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{exp.company} · {exp.period}</p>
            </div>
            <span style={{
              background: exp.type === 'Current' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(86, 124, 141, 0.15)',
              border: '1px solid var(--teal)',
              color: 'var(--navy)',
              borderRadius: '40px',
              padding: '4px 16px',
              fontSize: '0.8rem',
              fontFamily: 'JetBrains Mono, monospace',
            }}>
              {exp.type}
            </span>
          </div>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
            {exp.points.map((p, idx) => <li key={idx} style={{ marginBottom: '0.5rem' }}>{p}</li>)}
          </ul>
        </div>
      ))}

      <Link to="/" className="back-btn">← Back to Home</Link>
      <footer className="footer">© 2025 Tayyaba Rehan · All rights reserved</footer>
    </div>
  );
}