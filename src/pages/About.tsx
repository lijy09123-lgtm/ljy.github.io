import '../App.css';

const techStack = [
  'LEO · MEO · GEO', 'Beamforming', 'Link Budget',
  'Signal Processing', '3D Visualization', 'Orbit Mechanics',
];

const experiences = [
  {
    role: 'Lead Payload Systems Engineer',
    company: 'GLOBALSTAR DYNAMICS',
    period: '2021 – Present',
    desc: 'Overseeing the development of Ku-band transponders and digital beamforming controllers for the Artemis-III relay constellation.',
  },
  {
    role: 'Senior Avionics Architect',
    company: 'ORBITAL NEXUS CORP',
    period: '2018 – 2021',
    desc: 'Designed radiation-hardened flight computers and implemented real-time OS modules for CubeSat deployment units.',
  },
  {
    role: 'Junior Signal Analyst',
    company: 'INSTITUTE OF SPACE RESEARCH',
    period: '2016 – 2018',
    desc: 'Developed noise reduction algorithms for deep-space telemetry data and optimized ground-station handover protocols.',
  },
];

const barColors = ['#f7931a', '#f7931a', 'rgba(247,147,26,0.5)', 'rgba(247,147,26,0.3)', 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.1)'];

const About = () => {
  return (
    <div style={{ paddingTop: 52 }}>
      <div className="about-layout">
        {/* Left column */}
        <aside className="about-left">
          <div className="xs-tile">
            <span className="xs-tile-text">XS</span>
            <span className="xs-tile-sub">小双</span>
          </div>
          <p className="about-name">Xiao Shuang</p>
          <p className="about-role">// Satellite Systems Engineer</p>
          <div className="about-divider" />
          <div className="about-contact-item">
            <span className="about-contact-icon">✉</span>
            <span>511489395@qq.com</span>
          </div>
          <div className="about-contact-item">
            <span className="about-contact-icon">✆</span>
            <span>185 0100 2922</span>
          </div>

          {/* Satellite status widget */}
          <div className="sat-widget">
            <div className="sat-widget-label">
              <span>Satellite Lock Status</span>
              <span className="sat-dot" />
            </div>
            <div className="sat-bars">
              {barColors.map((color, i) => (
                <div key={i} className="sat-bar" style={{ background: color }} />
              ))}
            </div>
          </div>
        </aside>

        {/* Right column */}
        <div>
          <p className="section-label">// Background</p>
          <div className="about-bio">
            <p>
              Based at the intersection of aerospace engineering and computational
              systems, I specialize in the architectural design and deployment of
              next-generation satellite constellations. My work bridges the gap
              between theoretical orbital mechanics and real-world mission-critical
              hardware.
            </p>
            <p>
              With over 6 years of experience in the space tech sector, I've
              contributed to multiple orbital deployments, focusing on phased-array
              antenna calibration and beamforming optimization for high-throughput
              telecommunication payloads. My mission is to streamline orbital
              connectivity through precise signal processing and automated
              constellation management.
            </p>
          </div>

          <p className="section-label">// Tech Stack</p>
          <div className="tech-grid" style={{ marginBottom: 56 }}>
            {techStack.map((item) => (
              <div key={item} className="tech-cell">{item}</div>
            ))}
          </div>

          <p className="section-label">// Mission History</p>
          <div className="timeline">
            {experiences.map((exp) => (
              <div key={exp.role} className="timeline-item">
                <div className="timeline-dot" />
                <p className="timeline-role">{exp.role}</p>
                <p className="timeline-company">{exp.company}</p>
                <p className="timeline-period">{exp.period}</p>
                <p className="timeline-desc">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About page footer links */}
      <div className="about-footer-links">
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://researchgate.net" target="_blank" rel="noopener noreferrer">ResearchGate</a>
      </div>
    </div>
  );
};

export default About;
