import React from "react";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold" href="/">
          Mission App
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto">
            <a className="nav-link" href="/">
              Home
            </a>

            <a className="nav-link" href="/add">
              Add Mission
            </a>

            <a className="nav-link" href="/missions">
              View All
            </a>

            <a className="nav-link" href="/search">
              Search Mission
            </a>

            <a className="nav-link" href="/delete">
              Delete Mission
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;