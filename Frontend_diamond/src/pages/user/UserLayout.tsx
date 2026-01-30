import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import "../../styles/layout.css";

export default function UserLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="page">
      <header className="page-header">
        <h1>Diamond Bidding</h1>
        <nav className="nav-links">
          <Link to="/user/bids">Active bids</Link>
          <Link to="/user/my-bids">My bids</Link>
          <Link to="/user/results">Results</Link>
          <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{user?.email}</span>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
