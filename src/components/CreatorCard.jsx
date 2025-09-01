import { Link } from "react-router";

export default function CreatorCard({ creator }) {
  const { id, name, url, description, imageURL } = creator;

  return (
    <article className="card">
      <header>
        {imageURL && <img src={imageURL} alt={name} />}
        <h3 className="pt-2">{name}</h3>
        <p>{new URL(url || "https://example.com").hostname}</p>
      </header>
      <p>{description}</p>
      <div className="stack">
        <Link role="button" to={`/creators/${id}`}>
          View
        </Link>
        <Link role="button" className="secondary" to={`/creators/${id}/edit`}>
          Edit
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
