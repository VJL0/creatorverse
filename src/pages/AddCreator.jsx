import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { supabase } from "../client";

export default function AddCreator() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    url: "",
    description: "",
    imageURL: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    // simple validation
    if (!form.name.trim() || !form.url.trim() || !form.description.trim()) {
      setError("Name, URL, and description are required.");
      return;
    }
    try {
      setSubmitting(true);
      const { error } = await supabase.from("creators").insert([
        {
          name: form.name.trim(),
          url: form.url.trim(),
          description: form.description.trim(),
          imageURL: form.imageURL.trim() || null,
        },
      ]);
      if (error) throw error;
      navigate("/");
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2>Add Creator</h2>
      <form onSubmit={onSubmit}>
        <label>
          Name
          <input
            type="text"
            placeholder="e.g., Fireship"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
        </label>
        <label>
          URL
          <input
            type="url"
            placeholder="https://youtube.com/@example"
            value={form.url}
            onChange={(e) => update("url", e.target.value)}
            required
          />
        </label>
        <label>
          Description
          <textarea
            placeholder="What do they make? Why follow them?"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            required
            rows={5}
          />
        </label>
        <label>
          Image URL (optional)
          <input
            type="url"
            placeholder="https://.../cover.jpg"
            value={form.imageURL}
            onChange={(e) => update("imageURL", e.target.value)}
          />
        </label>
        {error && <p role="alert">Error: {error}</p>}
        <div className="stack">
          <button type="submit" disabled={submitting}>
            {submitting ? "Adding…" : "Add Creator"}
          </button>
          <Link role="button" className="secondary" to="/">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}
