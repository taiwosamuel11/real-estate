import { Link } from "react-router-dom";
import "./sidebar.scss";

export default function Sidebar() {
  return (
    <aside className="site-sidebar">
      <div className="brand">
        <img src="/logo 2.jpg" alt="HavenNest" />
        <div className="brandText">
          <h3>HavenNest</h3>
          <span>Find Your Next Home</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <Link to="/">Home</Link>
        <Link to="/list">Browse</Link>
        <Link to="/agents">Agents</Link>
        <Link to="/new">Create Listing</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="sidebar-footer">
        <small>© 2025 HavenNest</small>
      </div>
    </aside>
  );
}
