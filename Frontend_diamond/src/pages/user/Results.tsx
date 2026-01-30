import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useResults } from "../../hooks/useResults";
import type { BidResult } from "../../utils/types";
import "../../styles/layout.css";

/** User: results (WIN / LOSE) – shows all completed bids with results */
export default function Results() {
  const { results, loading, error, fetchMyResults } = useResults();

  useEffect(() => {
    fetchMyResults();
  }, []);

  if (loading && results.length === 0) return <div className="loading">Loading results…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  const wins = results.filter(r => r.outcome === "WIN");
  const losses = results.filter(r => r.outcome === "LOSE");

  return (
    <div>
      <div className="page-header">
        <h2>My Results</h2>
        <Link to="/user/my-bids">View all bids</Link>
      </div>

      {results.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
          <p>No results yet.</p>
          <p style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>
            Results appear here after an admin declares the winner for completed auctions.
          </p>
          <Link to="/user/bids" style={{ marginTop: "1rem", display: "inline-block" }}>
            Browse active bids
          </Link>
        </div>
      ) : (
        <>
          {/* Summary */}
          <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
            <div className="card" style={{ flex: 1, textAlign: "center", padding: "1.5rem" }}>
              <div style={{ fontSize: "2rem", fontWeight: 700, color: "green" }}>{wins.length}</div>
              <div style={{ color: "var(--text-muted)" }}>Wins</div>
            </div>
            <div className="card" style={{ flex: 1, textAlign: "center", padding: "1.5rem" }}>
              <div style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-muted)" }}>{losses.length}</div>
              <div style={{ color: "var(--text-muted)" }}>Losses</div>
            </div>
          </div>

          {/* Results list */}
          <ul className="card-list">
            {results.map((r) => (
              <ResultCard key={r.id} result={r} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function ResultCard({ result }: { result: BidResult }) {
  const isWin = result.outcome === "WIN";
  const diamondName = result.diamondName ?? `Bid ${result.bidId}`;
  const winningAmount = Number(result.winningAmount ?? 0);
  const userBidAmount = Number(result.userBidAmount ?? 0);

  return (
    <li
      className="card"
      style={{
        borderLeft: `4px solid ${isWin ? "green" : "#ccc"}`,
        backgroundColor: isWin ? "rgba(0,200,100,0.05)" : undefined,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <strong style={{ fontSize: "1.1rem" }}>{diamondName}</strong>
          <span
            className={`badge ${isWin ? "badge-active" : "badge-closed"}`}
            style={{ marginLeft: "0.75rem" }}
          >
            {isWin ? "WON" : "LOST"}
          </span>
        </div>
      </div>

      <div style={{ marginTop: "1rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
        <div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Winning bid</div>
          <div style={{ fontWeight: 600 }}>${winningAmount.toFixed(2)}</div>
        </div>
        <div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Your bid</div>
          <div style={{ fontWeight: 600 }}>${userBidAmount.toFixed(2)}</div>
        </div>
      </div>

      {result.declaredAt && (
        <div style={{ marginTop: "0.75rem", color: "var(--text-muted)", fontSize: "0.85rem" }}>
          Declared: {new Date(result.declaredAt).toLocaleString()}
        </div>
      )}
    </li>
  );
}
