import { useEffect, useState } from "react";
import { Link } from "react-router";
import { supabase } from "../client";
import CreatorCard from "../components/CreatorCard";

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCreators() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("creators")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        setCreators(data || []);
      } catch (err) {
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    }
    fetchCreators();
  }, []);

  if (loading) {
    return (
      <div className="center">
        <progress aria-busy="true"></progress>
        <p>Loading creators…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="center">
        <p role="alert">Error: {error}</p>
        <Link to="/creators/new">Add your first creator</Link>
      </div>
    );
  }

  return (
    <section>
      <header className="stack" style={{ justifyContent: "space-between" }}>
        <h2>Featured Creators</h2>
      </header>
      <div className="spacer"></div>
      {creators.length === 0 ? (
        <article className="center">
          <p>No creators yet. Be the first!</p>
          <Link role="button" to="/creators/new">
            Add Creator
          </Link>
        </article>
      ) : (
        <>
          <div className="grid">
            {creators.map((c) => (
              <CreatorCard key={c.id} creator={c} />
            ))}
          </div>
          <Link role="button" to="/creators/new">
            + Add Creator
          </Link>
        </>
      )}
    </section>
  );
}
