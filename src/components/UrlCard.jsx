import React from "react";

function UrlCard({ data }) {

  const copyLink = () => {

    navigator.clipboard.writeText(data.shortUrl);

    alert("Short URL Copied Successfully!");

  };

  return (

    <div className="url-card">

      <h2>✅ URL Shortened Successfully</h2>

      <div className="card-row">

        <strong>Original URL :</strong>

        <a
          href={data.originalUrl}
          target="_blank"
          rel="noreferrer"
        >
          {data.originalUrl}
        </a>

      </div>

      <div className="card-row">

        <strong>Short URL :</strong>

        <a
          href={data.shortUrl}
          target="_blank"
          rel="noreferrer"
        >
          {data.shortUrl}
        </a>

      </div>

      <div className="button-group">

        <button
          className="copy-btn"
          onClick={copyLink}
        >
          📋 Copy
        </button>

        <a
          href={data.shortUrl}
          target="_blank"
          rel="noreferrer"
        >
          <button className="visit-btn">
            🌐 Visit
          </button>
        </a>

      </div>

    </div>

  );

}

export default UrlCard;