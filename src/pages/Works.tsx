import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

/* ── Project card SVG graphics ──────────────────────────── */
const SatelliteOrbitGraphic = () => (
  <svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true">
    {/* Eye / orbital lens shape */}
    <path d="M 40 90 Q 160 20 280 90 Q 160 160 40 90 Z"
      fill="none" stroke="rgba(247,147,26,0.5)" strokeWidth="1" />
    {/* Inner circle (planet) */}
    <circle cx="160" cy="90" r="28" fill="none" stroke="rgba(247,147,26,0.35)" strokeWidth="1" />
    <circle cx="160" cy="90" r="6" fill="rgba(247,147,26,0.4)" />
    {/* Satellites */}
    <circle cx="40" cy="90" r="5" fill="#f7931a" />
    <circle cx="280" cy="90" r="5" fill="#f7931a" />
    <circle cx="160" cy="20" r="3.5" fill="rgba(255,214,0,0.8)" />
    {/* Cross lines */}
    <line x1="160" y1="20" x2="160" y2="160" stroke="rgba(247,147,26,0.1)" strokeWidth="1" strokeDasharray="3 5" />
    <line x1="40" y1="90" x2="280" y2="90" stroke="rgba(247,147,26,0.1)" strokeWidth="1" strokeDasharray="3 5" />
    {/* Signal arcs */}
    <path d="M 40 90 Q 100 55 160 90" fill="none" stroke="rgba(247,147,26,0.25)" strokeWidth="1" strokeDasharray="2 4" />
  </svg>
);

const VisualizationGraphic = () => (
  <svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true">
    {/* Wireframe pyramid */}
    <polygon points="160,20 280,160 40,160"
      fill="none" stroke="rgba(247,147,26,0.45)" strokeWidth="1" />
    {/* Inner triangles */}
    <polygon points="160,55 240,140 80,140"
      fill="none" stroke="rgba(247,147,26,0.25)" strokeWidth="1" />
    <polygon points="160,90 200,130 120,130"
      fill="none" stroke="rgba(247,147,26,0.15)" strokeWidth="1" />
    {/* Apex dot */}
    <circle cx="160" cy="20" r="4" fill="#f7931a" />
    {/* Base dots */}
    <circle cx="280" cy="160" r="3.5" fill="rgba(247,147,26,0.6)" />
    <circle cx="40" cy="160" r="3.5" fill="rgba(247,147,26,0.6)" />
    {/* Data point dot */}
    <circle cx="200" cy="95" r="4" fill="#ffd600" />
    {/* Vertical lines from apex */}
    <line x1="160" y1="20" x2="160" y2="160" stroke="rgba(247,147,26,0.12)" strokeWidth="1" strokeDasharray="3 5" />
  </svg>
);

const WorkspaceGraphic = () => (
  <svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true">
    {/* Sidebar */}
    <rect x="24" y="24" width="70" height="132" rx="4"
      fill="none" stroke="rgba(247,147,26,0.35)" strokeWidth="1" />
    {/* Sidebar items */}
    {[44, 64, 84, 104].map((y) => (
      <rect key={y} x="34" y={y} width="50" height="8" rx="2"
        fill="rgba(247,147,26,0.1)" stroke="rgba(247,147,26,0.2)" strokeWidth="0.5" />
    ))}
    {/* Main panel */}
    <rect x="106" y="24" width="190" height="60" rx="4"
      fill="none" stroke="rgba(247,147,26,0.3)" strokeWidth="1" />
    {/* Sub panels */}
    <rect x="106" y="96" width="90" height="60" rx="4"
      fill="none" stroke="rgba(247,147,26,0.25)" strokeWidth="1" />
    <rect x="206" y="96" width="90" height="60" rx="4"
      fill="none" stroke="rgba(247,147,26,0.25)" strokeWidth="1" />
    {/* Dots */}
    <circle cx="126" cy="44" r="3" fill="rgba(247,147,26,0.5)" />
    <circle cx="296" cy="44" r="3" fill="rgba(255,214,0,0.6)" />
  </svg>
);

type FilterKey = 'all' | 'satellite' | 'visualization' | 'platform';

const projects = [
  {
    id: '1',
    category: 'satellite',
    cat: 'Satellite',
    title: 'Satellite Internet System',
    desc: 'Architecture design for low-latency global connectivity. Focusing on seamless handovers between orbital nodes and ground terminals for mission-critical telemetry.',
    tags: ['Satellite', 'Orbit', 'Beam', 'High/Low Earth', 'Terminal', 'Signal Station', 'Inter-satellite Link'],
    Graphic: SatelliteOrbitGraphic,
  },
  {
    id: '2',
    category: 'visualization',
    cat: 'Visualization',
    title: 'to-g 3D Visualization',
    desc: 'A robust enterprise platform for real-time 3D geospatial rendering and large-scale data visualization, enabling complex urban planning and logistics management.',
    tags: ['Real-time Rendering', 'Data Visualization', 'WebGL', 'Digital Twin'],
    Graphic: VisualizationGraphic,
  },
  {
    id: '3',
    category: 'platform',
    cat: 'Platform',
    title: 'Collaborative Workspace',
    desc: 'A next-generation team collaboration ecosystem inspired by Feishu, optimized for high-velocity tech teams. Integrates document versioning, real-time sync, and mission-timeline tracking.',
    tags: ['Team Collaboration', 'Sync Engine', 'Productivity', 'UX Research'],
    Graphic: WorkspaceGraphic,
  },
];

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'satellite', label: 'Satellite' },
  { key: 'visualization', label: 'Visualization' },
  { key: 'platform', label: 'Platform' },
];

const Works = () => {
  const [active, setActive] = useState<FilterKey>('all');

  const visible = active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <div style={{ paddingTop: 52, flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div className="works-page">
        <div className="works-header">
          <div>
            <h1 className="works-title">Works</h1>
            <p className="section-label">// Selected Projects</p>
          </div>
          <div className="works-filters">
            {filters.map((f) => (
              <button
                key={f.key}
                className={`filter-btn${active === f.key ? ' active' : ''}`}
                onClick={() => setActive(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="works-grid">
          {visible.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-graphic">
                <project.Graphic />
              </div>
              <div className="project-body">
                <p className="project-cat">{project.cat}</p>
                <p className="project-title-text">{project.title}</p>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <a href="#" className="project-link">→ Details ——</a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="works-cta-banner">
          <h2 className="works-cta-title">Ready for the next mission?</h2>
          <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
        </div>
      </div>
    </div>
  );
};

export default Works;
