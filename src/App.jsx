import { useState, useEffect, useCallback } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";
import UrlCard from "./components/UrlCard";
import Analytics from "./components/Analytics";
import Footer from "./components/Footer";

import "./App.css";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "/api"
).replace(/\/+$/, "");

const getErrorMessage = (err, fallback) =>
  err.response?.data?.message || fallback;

function App() {
  const [urlData, setUrlData] = useState(null);
  const [urlHistory, setUrlHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");

  const applyUrlList = useCallback((data) => {
    const list = Array.isArray(data) ? data : [];
    setUrlHistory(list);
    setUrlData((prev) =>
      prev ? list.find((item) => item._id === prev._id) || prev : list[0] || null
    );
  }, []);

  useEffect(() => {
    let cancelled = false;

    axios
      .get(`${API_BASE_URL}/urls`)
      .then(({ data }) => {
        if (!cancelled) applyUrlList(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            getErrorMessage(
              err,
              "Could not load saved links. Make sure the backend server is running."
            )
          );
        }
      })
      .finally(() => {
        if (!cancelled) setHistoryLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applyUrlList]);

  const handleRefresh = async () => {
    try {
      setHistoryLoading(true);
      const { data } = await axios.get(`${API_BASE_URL}/urls`);
      applyUrlList(data);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Could not load saved links. Make sure the backend server is running."
        )
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  const shortenUrl = async (originalUrl) => {
    try {
      setLoading(true);
      setError("");

      const { data: created } = await axios.post(`${API_BASE_URL}/shorten`, {
        originalUrl,
      });

      setUrlData(created);
      setUrlHistory((prev) => [
        created,
        ...prev.filter((item) => item._id !== created._id),
      ]);
      return true;
    } catch (err) {
      setError(getErrorMessage(err, "Unable to shorten URL."));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteUrl = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_BASE_URL}/delete/${id}`);
      setUrlHistory((prev) => {
        const next = prev.filter((item) => item._id !== id);
        setUrlData((current) =>
          current?._id === id ? next[0] || null : current
        );
        return next;
      });
    } catch (err) {
      setError(getErrorMessage(err, "Unable to delete URL."));
    }
  };

  return (
    <div className="app">
      <Navbar />

      <main className="container" id="home">
        <h1>URL Link Shortener</h1>
        <p className="subtitle">Convert Long URLs into Short URLs</p>

        <UrlForm shortenUrl={shortenUrl} loading={loading} />

        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="dismiss-btn"
              onClick={() => setError("")}
              aria-label="Dismiss error"
            >
              ✕
            </button>
          </div>
        )}

        {loading && <h2 className="loading">Creating Short URL...</h2>}

        {urlData && <UrlCard data={urlData} />}

        <Analytics
          data={urlData}
          history={urlHistory}
          historyLoading={historyLoading}
          onRefresh={handleRefresh}
          onSelect={setUrlData}
          onDelete={deleteUrl}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
