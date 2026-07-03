import React from "react";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        🔗 Link Shortener
      </div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/">Analytics</a></li>
        <li><a href="/">About</a></li>
      </ul>

    </nav>
  );
}

export default Navbar;