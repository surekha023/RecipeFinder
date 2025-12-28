import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  if (!isLoggedIn) return null;

  return (
    <nav className="navbar">
      <h2>🍲 Recipe Finder</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
