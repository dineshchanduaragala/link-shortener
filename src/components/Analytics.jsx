import React from "react";

function Analytics({ data }) {

  if (!data) return null;

  return (

    <div className="analytics">

      <h2>📊 URL Analytics</h2>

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
          <p>{data.clicks}</p>
        </div>

        <div className="analytics-card">
          <h3>📅 Created On</h3>
          <p>
            {new Date(data.createdAt).toLocaleString()}
          </p>
        </div>

      </div>

    </div>

  );

}

export default Analytics;