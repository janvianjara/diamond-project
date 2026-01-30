import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useAuth } from "../../hooks/useAuth";
import { fetchUsers, updateUserStatus } from "../../store/slices/usersSlice";
import type { User } from "../../utils/types";
import "../../styles/layout.css";

/** Admin: view all users, activate/deactivate */
export default function AllUsers() {
  const dispatch = useAppDispatch();
  const { user: currentUser } = useAuth();
  const { list, loading, error } = useAppSelector((s) => s.users);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleToggleStatus = async (u: User) => {
    if (u.id === currentUser?.id) return;
    setTogglingId(u.id);
    try {
      await dispatch(
        updateUserStatus({ userId: u.id, is_active: !(u as any).is_active })
      ).unwrap();
    } finally {
      setTogglingId(null);
    }
  };

  if (loading && list.length === 0) return <div className="loading">Loading users…</div>;
  if (error) return <div className="alert-error">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h2>All users</h2>
        <Link to="/admin/users/create">Create user</Link>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "2rem" }}>
                  No users yet.
                </td>
              </tr>
            )}
            {list.map((u) => {
              const isActive = (u as any).is_active !== false;
              const isCurrentUser = u.id === currentUser?.id;
              return (
                <tr key={u.id}>
                  <td><strong>{u.name ?? u.email}</strong></td>
                  <td>{u.email}</td>
                  <td><span className={`badge badge-${u.role === "ADMIN" ? "active" : "draft"}`}>{u.role}</span></td>
                  <td>
                    <span className={isActive ? "badge badge-active" : "badge badge-closed"}>
                      {isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    {!isCurrentUser && (
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(u)}
                        disabled={!!togglingId}
                        className={isActive ? "btn-deactivate" : "btn-activate"}
                      >
                        {togglingId === u.id ? "..." : isActive ? "Deactivate" : "Activate"}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
