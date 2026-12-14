function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🔗 Link Shortener</div>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#analytics">Analytics</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
