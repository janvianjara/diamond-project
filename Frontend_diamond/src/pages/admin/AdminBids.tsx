import { Link } from "react-router-dom";
import "../../styles/layout.css";

/** Admin: /admin/bids – manage bids (per diamond from Diamonds) */
export default function AdminBids() {
  return (
    <div>
      <h2>Bids</h2>
      <p>Manage bids per diamond from the Diamonds page.</p>
      <Link to="/admin/diamonds">View diamonds</Link>
    </div>
  );
}
