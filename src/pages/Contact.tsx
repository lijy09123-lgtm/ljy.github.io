import '../App.css';

const GlobeGraphic = () => (
  <svg viewBox="0 0 640 320" width="100%" aria-hidden="true" style={{ display: 'block' }}>
    <defs>
      <radialGradient id="globe-glow" cx="50%" cy="60%" r="50%">
        <stop offset="0%" stopColor="rgba(247,147,26,0.18)" />
        <stop offset="60%" stopColor="rgba(20,40,80,0.4)" />
        <stop offset="100%" stopColor="rgba(10,10,11,0.8)" />
      </radialGradient>
      <clipPath id="globe-clip">
        <ellipse cx="320" cy="160" rx="290" ry="145" />
      </clipPath>
    </defs>

    {/* Background fill */}
    <ellipse cx="320" cy="160" rx="290" ry="145" fill="url(#globe-glow)" />

    {/* Latitude lines */}
    {[-100, -60, -20, 20, 60, 100].map((offset) => (
      <ellipse key={offset} cx="320" cy={160 + offset * 0.35}
        rx={Math.sqrt(290 * 290 - Math.min(offset * offset * 0.9, 84000))}
        ry="18"
        fill="none" stroke="rgba(247,147,26,0.12)" strokeWidth="1"
        clipPath="url(#globe-clip)" />
    ))}

    {/* Longitude lines */}
    {[0, 30, 60, 90, 120, 150].map((angle) => (
      <ellipse key={angle} cx="320" cy="160" rx={angle < 90 ? 290 * Math.sin((angle * Math.PI) / 180) : 290 * Math.sin(((180 - angle) * Math.PI) / 180)}
        ry="145"
        fill="none" stroke="rgba(247,147,26,0.1)" strokeWidth="1"
        clipPath="url(#globe-clip)" />
    ))}

    {/* Orbital path around globe */}
    <ellipse cx="320" cy="160" rx="310" ry="50"
      fill="none" stroke="rgba(247,147,26,0.35)" strokeWidth="1"
      transform="rotate(-15 320 160)" />

    {/* Satellite on orbit */}
    <circle cx="610" cy="145" r="5" fill="#f7931a"
      style={{ filter: 'drop-shadow(0 0 6px rgba(247,147,26,0.8))' }} />
    <circle cx="36" cy="175" r="4" fill="rgba(247,147,26,0.6)" />

    {/* Connection lines */}
    <line x1="610" y1="145" x2="320" y2="160"
      stroke="rgba(247,147,26,0.15)" strokeWidth="1" strokeDasharray="4 5" />
    <line x1="36" y1="175" x2="320" y2="160"
      stroke="rgba(247,147,26,0.1)" strokeWidth="1" strokeDasharray="4 5" />

    {/* City dots */}
    <circle cx="370" cy="130" r="3" fill="rgba(255,214,0,0.7)" />
    <circle cx="280" cy="155" r="2.5" fill="rgba(247,147,26,0.6)" />
    <circle cx="420" cy="165" r="2" fill="rgba(247,147,26,0.5)" />
  </svg>
);

const socialLinks = [
  { label: 'GitHub', icon: '<>' },
  { label: 'WeChat', icon: '◎' },
  { label: 'LinkedIn', icon: '⇢' },
];

const Contact = () => {
  return (
    <div style={{ paddingTop: 52, flex: 1 }}>
      <div className="contact-page">
        <p className="section-label">// Let's Connect</p>
        <h1 className="contact-title">Get In Touch</h1>
        <p className="contact-sub">
          I'm currently available for new opportunities and design collaborations.
          If you have a mission-critical project or just want to say hi, feel free
          to reach out.
        </p>

        {/* Email card */}
        <div className="contact-card">
          <p className="contact-card-label">Direct Channel</p>
          <a href="mailto:511489395@qq.com" className="contact-card-email">
            511489395@qq.com
          </a>
        </div>

        {/* Phone card */}
        <div className="contact-card">
          <div className="contact-card-phone">
            <span className="contact-phone-icon">✆</span>
            <span>+86 185 0100 2922</span>
          </div>
        </div>

        {/* Social row */}
        <div className="social-row">
          {socialLinks.map((s) => (
            <a key={s.label} href="#" className="social-btn">
              <span style={{ fontFamily: 'monospace', color: 'var(--accent)' }}>{s.icon}</span>
              {s.label}
            </a>
          ))}
        </div>

        {/* Globe graphic */}
        <div className="globe-wrap">
          <GlobeGraphic />
          <div className="transmission-badge">
            <div className="sat-dot" />
            <span>Transmission Active: Beijing, CN</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
