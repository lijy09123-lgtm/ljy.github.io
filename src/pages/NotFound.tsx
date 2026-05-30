import { Link } from 'react-router-dom';
import '../App.css';

const NotFound = () => {
  return (
    <div className="not-found">
      <p className="not-found-code">404</p>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24 }}>Signal Lost</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>This page doesn't exist in the constellation.</p>
      <Link to="/" className="btn btn-outline-accent" style={{ marginTop: 24 }}>
        ← Return to Base
      </Link>
    </div>
  );
};

export default NotFound;
