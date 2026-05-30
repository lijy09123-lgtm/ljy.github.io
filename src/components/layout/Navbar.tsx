import { Link, NavLink } from 'react-router-dom';
import '../../App.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" aria-label="Home">S</Link>

      <ul className="navbar-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/works">Works</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>

      <Link to="/contact" className="navbar-cta">Contact</Link>
    </nav>
  );
};

export default Navbar;
