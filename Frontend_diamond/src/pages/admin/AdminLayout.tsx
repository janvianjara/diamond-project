import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import "../../styles/layout.css";

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="page">
      <header className="page-header">
        <h1>Admin – Diamond Bidding</h1>
        <nav className="nav-links">
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/diamonds">Diamonds</Link>
          <Link to="/admin/bids">Auctions</Link>
          <Link to="/admin/bids/history">Bid History</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/results">Results</Link>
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
