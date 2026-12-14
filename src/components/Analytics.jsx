import { useState } from "react";

function Analytics({
  data,
  history,
  historyLoading,
  onRefresh,
  onSelect,
  onDelete,
}) {
  const [copiedId, setCopiedId] = useState(null);

  const totalClicks = history.reduce((sum, item) => sum + (item.clicks || 0), 0);

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard.writeText(item.shortUrl);
      setCopiedId(item._id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section className="analytics" id="analytics">
      <div className="analytics-header">
        <h2>📊 URL Analytics</h2>
        <button
          type="button"
          className="refresh-btn"
          onClick={onRefresh}
          disabled={historyLoading}
        >
          {historyLoading ? "Refreshing..." : "🔄 Refresh Clicks"}
        </button>
      </div>

      {data && (
        <div className="analytics-grid">
          <div className="analytics-card">
            <h3>🔗 Original URL</h3>
            <p>{data.originalUrl}</p>
          </div>

          <div className="analytics-card">
            <h3>⚡ Short URL</h3>
            <p>{data.shortUrl}</p>
          </div>

          <div className="analytics-card">
            <h3>👆 Total Clicks</h3>
            <p>{data.clicks ?? 0}</p>
          </div>

          <div className="analytics-card">
            <h3>📅 Created On</h3>
            <p>
              {data.createdAt
                ? new Date(data.createdAt).toLocaleString()
                : "N/A"}
            </p>
          </div>
        </div>
      )}

      <div className="history-section">
        <div className="history-summary">
          <h3>Recent Shortened Links ({history.length})</h3>
          <span>Total Clicks Across All Links: {totalClicks}</span>
        </div>

        {history.length === 0 ? (
          <p className="empty-history">
            {historyLoading
              ? "Loading saved links..."
              : "No shortened links yet. Paste a URL above to get started."}
          </p>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div
                key={item._id}
                className={`history-item ${
                  data?._id === item._id ? "active" : ""
                }`}
              >
                <div className="history-info">
                  <a
                    className="history-short"
                    href={item.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.shortUrl}
                  </a>
                  <p className="history-original">{item.originalUrl}</p>
                  <span className="history-meta">
                    👆 {item.clicks ?? 0} clicks · 📅{" "}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="history-actions">
                  <button
                    type="button"
                    className="small-btn view-btn"
                    onClick={() => onSelect(item)}
                  >
                    Inspect
                  </button>
                  <button
                    type="button"
                    className="small-btn copy-small-btn"
                    onClick={() => handleCopy(item)}
                  >
                    {copiedId === item._id ? "Copied!" : "Copy"}
                  </button>
                  <button
                    type="button"
                    className="small-btn delete-btn"
                    onClick={() => onDelete(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Analytics;
