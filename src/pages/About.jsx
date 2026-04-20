import { Link } from 'react-router-dom';

const stats = [
  { label: 'Experience', value: '2+ Years' },
  { label: 'Projects built', value: '10+' },
  { label: 'Technologies', value: '20+' },
  { label: 'Clients served', value: '5+' },
];

export default function About() {
  return (
    <div className="page-wrapper">
      <span className="section-label">// about.me</span>
      <h1 className="page-title">About Me</h1>
      <hr className="page-divider" />

      <div className="card fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '28px', flexWrap: 'wrap' }}>
          {/* TR logo with #3a004d background */}
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '24px',
            background: '#3a004d', // your specified color
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 700,
            color: 'white', // keeps text readable
            boxShadow: 'var(--shadow-md)',
          }}>TR</div>
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '4px', color: 'var(--navy)' }}>Tayyaba Rehan</h2>
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.9rem', color: 'var(--teal)' }}>
              Full Stack Developer · Mobile · AI Enthusiast
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {stats.map((s) => (
            <div key={s.label} style={{
              background: 'rgba(86, 124, 141, 0.08)',
              border: '1px solid rgba(86, 124, 141, 0.2)',
              borderRadius: '20px',
              padding: '18px 8px',
              textAlign: 'center',
              backdropFilter: 'blur(4px)',
            }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--navy)' }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.2rem' }}>
          I am <strong>Tayyaba Rehan</strong>, a Computing & Technology student passionate about building modern, scalable, and user‑focused software solutions. My goal is to grow as a full‑stack engineer and turn ideas into impactful digital products.
        </p>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.2rem' }}>
          Technical Expertise: I work with MERN Stack, .NET Core, Flask, React, Node.js, SQL, and MongoDB. I also develop cross‑platform mobile apps using Flutter and integrate AI APIs into real‑world applications.
        </p>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.2rem' }}>
          Highlights: I have participated in innovative tech initiatives and AI‑based projects including real‑time systems like Multivox (AI dubbing & subtitling). These experiences strengthened my problem‑solving and implementation skills.
        </p>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.2rem' }}>
          Current Focus: Expanding into Big Data and Hadoop ecosystems while continuously improving my development skills through practical projects. My vision is to work with global tech companies and eventually build my own tech venture.
        </p>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          I am passionate about learning, building, and collaborating on meaningful projects that create real‑world impact.
        </p>
      </div>

      <Link to="/" className="back-btn">← Back to Home</Link>
      <footer className="footer">© 2025 Tayyaba Rehan · All rights reserved</footer>
    </div>
  );
}