import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "../../styles/layout.css";

interface DeclaredResult {
  id: string;
  bidId: string;
  diamondName: string;
  winnerUserId: string;
  winnerName: string;
  winningAmount: number;
  declaredAt: string;
}

/** Admin: /admin/results – all declared results */
export default function AdminResults() {
  const [results, setResults] = useState<DeclaredResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const { data } = await api.get("/admin/bids/results");
        setResults(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setError(err.response?.data?.message ?? "Failed to load results");
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) return <div className="loading">Loading results…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>Declared Results</h2>
        <Link to="/admin/bids">View all bids</Link>
      </div>

      {results.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
          No results declared yet. Go to a bid details page to declare a result after the bid ends.
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Diamond</th>
                <th>Winner</th>
                <th>Winning Amount</th>
                <th>Declared At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.diamondName}</strong></td>
                  <td>{r.winnerName}</td>
                  <td>${Number(r.winningAmount).toFixed(2)}</td>
                  <td>{r.declaredAt ? new Date(r.declaredAt).toLocaleString() : "—"}</td>
                  <td>
                    <Link to={`/admin/bids/${r.bidId}`}>View bid details</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
