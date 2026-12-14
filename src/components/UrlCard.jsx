import { useState } from "react";

function UrlCard({ data }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(data.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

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
        <button type="button" className="copy-btn" onClick={copyLink}>
          {copied ? "✓ Copied!" : "📋 Copy"}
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
