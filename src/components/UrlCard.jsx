import { useCopy } from "../hooks/useCopy";

function UrlCard({ data }) {
  const { copiedKey, copy } = useCopy();

  return (
    <div className="url-card">
      <h2>✅ URL Shortened Successfully</h2>

      <div className="card-row">
        <strong>Original URL :</strong>
        <a href={data.originalUrl} target="_blank" rel="noreferrer">
          {data.originalUrl}
        </a>
      </div>

      <div className="card-row">
        <strong>Short URL :</strong>
        <a href={data.shortUrl} target="_blank" rel="noreferrer">
          {data.shortUrl}
        </a>
      </div>

      <div className="button-group">
        <button
          type="button"
          className="copy-btn"
          onClick={() => copy(data.shortUrl)}
        >
          {copiedKey ? "✓ Copied!" : "📋 Copy"}
        </button>

        <a
          className="visit-btn"
          href={data.shortUrl}
          target="_blank"
          rel="noreferrer"
        >
          🌐 Visit
        </a>
      </div>
    </div>
  );
}

export default UrlCard;
