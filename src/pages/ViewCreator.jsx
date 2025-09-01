import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { supabase } from "../client";

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
        setCreator(data);
      } catch (err) {
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    }
    fetchCreator();
  }, [id]);

  if (loading)
    return (
      <div className="center">
        <progress aria-busy="true"></progress>
        <p>Loading…</p>
      </div>
    );
  if (error)
    return (
      <div className="center">
        <p role="alert">Error: {error}</p>
      </div>
    );
  if (!creator)
    return (
      <div className="center">
        <p>Creator not found.</p>
      </div>
    );

  const { name, url, description, imageURL } = creator;

  return (
    <article>
      <header>
        <h2>{name}</h2>
        <p className="muted">
          <a href={url} target="_blank" rel="noreferrer">
            {url}
          </a>
        </p>
      </header>
      {imageURL && (
        <img
          src={imageURL}
          alt={name}
          style={{
            width: "100%",
            maxHeight: 420,
            objectFit: "cover",
            borderRadius: "0.75rem",
          }}
        />
      )}
      <div className="spacer"></div>
      <p>{description}</p>
      <div className="stack">
        <Link role="button" to={`/creators/${id}/edit`}>
          Edit
        </Link>
        <Link role="button" className="secondary" to="/">
          Back
        </Link>
        <a
          role="button"
          className="contrast"
          href={url}
          target="_blank"
          rel="noreferrer"
        >
          Open Channel
        </a>
      </div>
    </article>
  );
}
