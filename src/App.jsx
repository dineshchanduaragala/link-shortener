import { useState, useEffect, useCallback } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";
import UrlCard from "./components/UrlCard";
import Analytics from "./components/Analytics";
import Footer from "./components/Footer";

import "./App.css";

const DEFAULT_API_URL = import.meta.env.PROD
  ? "/api"
  : "http://localhost:5000/api";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || DEFAULT_API_URL
).replace(/\/+$/, "");

function App() {
  const [urlData, setUrlData] = useState(null);
  const [urlHistory, setUrlHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");

  const applyUrlList = useCallback((list) => {
    setUrlHistory(list);
    setUrlData((prev) => {
      if (!prev) return list[0] || null;
      return list.find((item) => item._id === prev._id) || prev;
    });
  }, []);

  const fetchUrls = useCallback(async () => {
    try {
      setHistoryLoading(true);
      const response = await axios.get(`${API_BASE_URL}/urls`);
      const list = Array.isArray(response.data) ? response.data : [];
      applyUrlList(list);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not load saved links. Make sure the backend server is running."
      );
    } finally {
      setHistoryLoading(false);
    }
  }, [applyUrlList]);

  useEffect(() => {
    let ignore = false;

    const loadInitialUrls = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/urls`);
        if (ignore) return;
        const list = Array.isArray(response.data) ? response.data : [];
        applyUrlList(list);
      } catch (err) {
        if (ignore) return;
        setError(
          err.response?.data?.message ||
            "Could not load saved links. Make sure the backend server is running."
        );
      } finally {
        if (!ignore) {
          setHistoryLoading(false);
        }
      }
    };

    loadInitialUrls();
    return () => {
      ignore = true;
    };
  }, [applyUrlList]);

  const shortenUrl = async (originalUrl) => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.post(`${API_BASE_URL}/shorten`, {
        originalUrl,
      });

      const created = response.data;
      setUrlData(created);
      setUrlHistory((prev) => [
        created,
        ...prev.filter((item) => item._id !== created._id),
      ]);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to shorten URL.");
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
        setUrlData((current) => {
          if (current?._id === id) {
            return next[0] || null;
          }
          return current;
        });
        return next;
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete URL.");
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
          onRefresh={fetchUrls}
          onSelect={setUrlData}
          onDelete={deleteUrl}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
