import React from "react";
import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">📷 My Gallery</div>
        <nav>
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Gallery
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Favorites
          </NavLink>
        </nav>
      </div>
    </header>
  );
}