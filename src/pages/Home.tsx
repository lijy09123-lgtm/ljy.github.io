import { Link } from 'react-router-dom';
import '../App.css';
import MagicBento from '../components/MagicBento';
import Particles from '../components/Particles';

const OrbitalGraphic = () => (
  <svg viewBox="0 0 420 420" width="420" height="420" aria-hidden="true" style={{ opacity: 0.85 }}>
    <defs>
      <radialGradient id="orb-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="rgba(247,147,26,0.15)" />
        <stop offset="100%" stopColor="transparent" />
      </radialGradient>
    </defs>
    {/* Ambient glow */}
    <ellipse cx="210" cy="210" rx="160" ry="160" fill="url(#orb-glow)" />
    {/* Orbit 1 — equatorial, slightly tilted */}
    <ellipse cx="210" cy="210" rx="155" ry="55"
      fill="none" stroke="rgba(247,147,26,0.45)" strokeWidth="1"
      transform="rotate(-15 210 210)" />
    {/* Orbit 2 — polar-ish */}
    <ellipse cx="210" cy="210" rx="155" ry="55"
      fill="none" stroke="rgba(247,147,26,0.3)" strokeWidth="1"
      transform="rotate(60 210 210)" />
    {/* Orbit 3 — diagonal */}
    <ellipse cx="210" cy="210" rx="155" ry="55"
      fill="none" stroke="rgba(247,147,26,0.25)" strokeWidth="1"
      transform="rotate(120 210 210)" />
    {/* Central body */}
    <circle cx="210" cy="210" r="18" fill="none" stroke="rgba(247,147,26,0.5)" strokeWidth="1" />
    <circle cx="210" cy="210" r="6" fill="rgba(247,147,26,0.7)" />
    {/* Satellites — dots on orbits */}
    <circle cx="365" cy="210" r="4" fill="#f7931a" />
    <circle cx="55" cy="210" r="3" fill="rgba(247,147,26,0.6)" />
    {/* Orbit 2 point */}
    <circle cx="288" cy="72" r="4" fill="#f7931a" />
    <circle cx="132" cy="348" r="3" fill="rgba(247,147,26,0.5)" />
    {/* Orbit 3 point */}
    <circle cx="288" cy="348" r="4" fill="#ffd600" />
    <circle cx="132" cy="72" r="3" fill="rgba(255,214,0,0.5)" />
    {/* Fine connector lines */}
    <line x1="365" y1="210" x2="210" y2="210" stroke="rgba(247,147,26,0.12)" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="288" y1="72" x2="210" y2="210" stroke="rgba(247,147,26,0.1)" strokeWidth="1" strokeDasharray="4 4" />
  </svg>
);

const workItems = [
  { label: 'Satellite Internet', desc: 'Low-latency orbital mesh infrastructure and ground station data pipelines.' },
  { label: '3D Visualization', desc: 'Real-time geospatial rendering for telecommunication network monitoring.' },
  { label: 'Workspace Tools', desc: 'Productivity frameworks for high-precision engineering teams.' },
];

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        <path d="m4.93 4.93 2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
      </svg>
    ),
    title: 'Aerospace Systems',
    desc: 'Design and implementation of complex orbital data models and satellite constellation management interfaces.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: '3D Interactive',
    desc: 'Building immersive Three.js and WebGL visualizations that translate abstract data into tangible 3D environments.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    title: 'Data Visualization',
    desc: 'Architecting high-performance dashboards for mission control and enterprise-level telemetry analysis.',
  },
];

const Home = () => {
  return (
    <>
      {/* Hero */}
      <section className="hero bg-grid">
        <div className="hero-glow-1" />
        <div className="hero-glow-2" />
        <div className="hero-inner" style={{ overflow: 'hidden' }}>
          {/* Particles background */}
          <div className="hero-inner-bg">
            <Particles
              particleColors={["#ffffff"]}
              particleCount={200}
              particleSpread={10}
              speed={0.1}
              particleBaseSize={100}
              moveParticlesOnHover
              alphaParticles={false}
              disableRotation={false}
              pixelRatio={1}
            />
          </div>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <p className="hero-eyebrow">// HELLO, WORLD</p>
            <h1 className="hero-title">
              Nice to meet<br />
              <span className="gradient-text">you.</span>
            </h1>
            <p className="hero-subtitle">Engineer · Satellite Systems · Visualization</p>
            <div className="hero-cta">
              <Link to="/works" className="btn btn-primary">View My Work →</Link>
              <Link to="/contact" className="btn btn-ghost">Get In Touch</Link>
            </div>
          </div>
          <div className="hero-graphic" style={{ position: 'relative', zIndex: 2 }}>
            <OrbitalGraphic />
          </div>
        </div>
      </section>

      {/* Works strip */}
      <div className="works-strip">
        <div className="works-strip-inner">
          {workItems.map((item) => (
            <div key={item.label} className="works-strip-card">
              <p className="works-strip-label">{item.label}</p>
              <p className="works-strip-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What I Do */}
      <section className="competencies">
        <div className="competencies-header">
          <div>
            <p className="section-label">// Core Competencies</p>
            <h2 className="competencies-title">What I Do</h2>
          </div>
          <p className="competencies-tagline">
            Bridging the gap between orbital mechanics and interactive digital
            experiences through precision engineering.
          </p>
        </div>
        <div className="feature-cards">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <p className="feature-title">{f.title}</p>
              <p className="feature-desc">{f.desc}</p>
              <Link to="/works" className="feature-link">Learn More →</Link>
            </div>
          ))}
        </div>
      </section>
      {/* MagicBento Section */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px 96px' }}>
        <p className="section-label">// Capabilities</p>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, marginBottom: 40 }}>
          What We Build
        </h2>
        <MagicBento
          textAutoHide={true}
          enableStars
          enableSpotlight
          enableBorderGlow={true}
          enableTilt={false}
          enableMagnetism={false}
          clickEffect
          spotlightRadius={400}
          particleCount={12}
          glowColor="132, 0, 255"
          disableAnimations={false}
        />
      </section>
    </>
  );
};

export default Home;
