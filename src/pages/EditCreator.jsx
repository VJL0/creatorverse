import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { supabase } from "../client";

export default function EditCreator() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    url: "",
    description: "",
    imageURL: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  useEffect(() => {
    async function fetchCreator() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("creators")
          .select("*")
          .eq("id", id)
          .single();
        if (error) throw error;
        setForm({
          name: data.name || "",
          url: data.url || "",
          description: data.description || "",
          imageURL: data.imageURL || "",
        });
      } catch (err) {
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    }
    fetchCreator();
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!form.name.trim() || !form.url.trim() || !form.description.trim()) {
      setError("Name, URL, and description are required.");
      return;
    }
    try {
      setSubmitting(true);
      const { error } = await supabase
        .from("creators")
        .update({
          name: form.name.trim(),
          url: form.url.trim(),
          description: form.description.trim(),
          imageURL: form.imageURL.trim() || null,
        })
        .eq("id", id);
      if (error) throw error;
      navigate(`/creators/${id}`);
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function onDelete() {
    const confirmed = window.confirm(
      "Delete this creator? This cannot be undone."
    );
    if (!confirmed) return;
    try {
      const { error } = await supabase.from("creators").delete().eq("id", id);
      if (error) throw error;
      navigate("/");
    } catch (err) {
      setError(err.message || String(err));
    }
  }

  if (loading)
    return (
      <div className="center">
        <progress aria-busy="true"></progress>
        <p>Loading…</p>
      </div>
    );

  return (
    <section>
      <h2>Edit Creator</h2>
      <form onSubmit={onSubmit}>
        <label>
          Name
          <input
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
        </label>
        <label>
          URL
          <input
            type="url"
            value={form.url}
            onChange={(e) => update("url", e.target.value)}
            required
          />
        </label>
        <label>
          Description
          <textarea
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
            value={form.imageURL}
            onChange={(e) => update("imageURL", e.target.value)}
          />
        </label>
        {error && <p role="alert">Error: {error}</p>}
        <div className="stack">
          <button type="submit" disabled={submitting}>
            {submitting ? "Saving…" : "Save Changes"}
          </button>
          <button type="button" className="secondary danger" onClick={onDelete}>
            Delete
          </button>
          <Link role="button" className="secondary" to={`/creators/${id}`}>
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}
