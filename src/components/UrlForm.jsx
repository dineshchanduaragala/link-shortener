import { useState } from "react";

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

function UrlForm({ shortenUrl, loading }) {
  const [url, setUrl] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = url.trim();

    if (!isValidHttpUrl(trimmed)) {
      setValidationError(
        "Please enter a valid URL starting with http:// or https://"
      );
      return;
    }

    setValidationError("");
    const ok = await shortenUrl(trimmed);
    if (ok) {
      setUrl("");
    }
  };

  return (
    <div className="url-form">
      <form onSubmit={handleSubmit} noValidate>
        <input
          type="url"
          placeholder="Paste your long URL here (https://...)..."
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (validationError) setValidationError("");
          }}
          aria-label="Long URL"
          disabled={loading}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Shortening..." : "Shorten URL"}
        </button>
      </form>

      {validationError && (
        <p className="validation-error" role="alert">
          {validationError}
        </p>
      )}
    </div>
  );
}

export default UrlForm;
