import React from "react";
import { Outlet, Link } from "react-router-dom";
import "../css/app.css"; // optional, for styling header/sidebar

function Layout() {
  return (
    <div className="app-container">
      <header className="header">My Website</header>

      <div className="main">
        <aside className="sidebar">
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </aside>

        <main className="content">
          {/* This is where the current page content will render */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
