import { Link } from "react-router-dom";
import "../../styles/layout.css";

export default function AdminDashboard() {
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <ul className="card-list">
        <li className="card">
          <Link to="/admin/diamonds">View diamonds</Link> – List all diamonds and manage bids.
        </li>
        <li className="card">
          <Link to="/admin/bids">All bids</Link> – View all bids (id, diamond_id, base_bid_price, start_time, end_time, status, created_by).
        </li>
        <li className="card">
          <Link to="/admin/diamonds/create">Create diamond</Link> – Add a new diamond.
        </li>
        <li className="card">
          <Link to="/admin/users">View all users</Link> – List all users.
        </li>
        <li className="card">
          <Link to="/admin/users/create">Create user</Link> – Add a new user (ADMIN or USER).
        </li>
      </ul>
    </div>
  );
}
