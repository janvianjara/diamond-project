import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDiamonds } from "../../hooks/useDiamonds";
import "../../styles/layout.css";

export default function CreateDiamond() {
  const navigate = useNavigate();
  const { createDiamond, loading, error, clearError } = useDiamonds();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    const price = Number(basePrice);
    if (!name.trim() || Number.isNaN(price) || price < 0) return;
    try {
      await createDiamond({
        name: name.trim(),
        description: description.trim() || undefined,
        basePrice: price,
        imageUrl: imageUrl.trim() || undefined,
      }).unwrap();
      navigate("/admin/diamonds");
    } catch {
      // error set by slice
    }
  };

  return (
    <div>
      <h2>Create diamond</h2>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="basePrice">Base price</label>
          <input
            id="basePrice"
            type="number"
            min="0"
            step="0.01"
            value={basePrice}
            onChange={(e) => setBasePrice(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="imageUrl">Image URL</label>
          <input
            id="imageUrl"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </div>
        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Creating…" : "Create"}
          </button>
          <button type="button" onClick={() => navigate("/admin/diamonds")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
