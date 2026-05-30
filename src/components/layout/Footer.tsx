import { NavLink } from 'react-router-dom';
import '../../App.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">S</div>
      <ul className="footer-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/works">Works</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
      <p className="footer-copy">© 2025 Xiao Shuang · Orbital Precision Engineered</p>
    </footer>
  );
};

export default Footer;
