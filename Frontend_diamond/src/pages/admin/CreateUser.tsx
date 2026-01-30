import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { createUser, clearUsersError } from "../../store/slices/usersSlice";
import "../../styles/layout.css";

/** Admin: create user (POST /admin/users) */
export default function CreateUser() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { createLoading, error } = useAppSelector((s) => s.users);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"ADMIN" | "USER">("USER");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(clearUsersError());
    if (!name.trim() || !email.trim() || !password.trim()) return;
    try {
      await dispatch(createUser({ name: name.trim(), email: email.trim(), password, role })).unwrap();
      navigate("/admin/users");
    } catch {
      // error set by slice
    }
  };

  return (
    <div>
      <div className="page-header">
        <h2>Create user</h2>
        <Link to="/admin/users">← All users</Link>
      </div>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as "ADMIN" | "USER")}
          >
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" disabled={createLoading}>
            {createLoading ? "Creating…" : "Create user"}
          </button>
          <button type="button" onClick={() => navigate("/admin")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
