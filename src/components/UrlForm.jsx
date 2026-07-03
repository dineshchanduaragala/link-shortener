import React, { useState } from "react";

function UrlForm({ shortenUrl }) {

  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (url.trim() === "") {
      alert("Please enter a valid URL.");
      return;
    }

    shortenUrl(url);

    setUrl("");
  };

  return (

    <div className="url-form">

      <form onSubmit={handleSubmit}>

        <input
          type="url"
          placeholder="Paste your long URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />

        <button type="submit">
          Shorten URL
        </button>

      </form>

    </div>

  );

}

export default UrlForm;