import React, { useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import UrlForm from "./components/UrlForm";
import UrlCard from "./components/UrlCard";
import Analytics from "./components/Analytics";
import Footer from "./components/Footer";

import "./App.css";

function App() {

  const [urlData, setUrlData] = useState(null);
  const [loading, setLoading] = useState(false);

  const shortenUrl = async (originalUrl) => {

    try {

      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/shorten",
        {
          originalUrl: originalUrl,
        }
      );

      setUrlData(response.data);

    } catch (error) {

      alert("Unable to shorten URL");

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="app">

      <Navbar />

      <div className="container">

        <h1>URL Link Shortener</h1>

        <p className="subtitle">
          Convert Long URLs into Short URLs
        </p>

        <UrlForm shortenUrl={shortenUrl} />

        {loading &&

          <h2 className="loading">
            Creating Short URL...
          </h2>

        }

        {urlData &&

          <>
            <UrlCard data={urlData} />

            <Analytics data={urlData} />
          </>

        }

      </div>

      <Footer />

    </div>

  );

}

export default App;