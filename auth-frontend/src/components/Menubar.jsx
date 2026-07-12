import React from 'react';
import { Link } from 'react-router-dom';

function Menubar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3 text-warning" to="/">
          <i className="bi bi-shield-lock-fill me-2"></i>
          Authify
        </Link>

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
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link px-3" to="/">
                <i className="bi bi-house-door-fill me-1"></i>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link px-3" to="/login">
                <i className="bi bi-box-arrow-in-right me-1"></i>
                Login
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link px-3" to="/signup">
                <i className="bi bi-person-plus-fill me-1"></i>
                Sign Up
              </Link>
            </li>
          </ul>

          <div className="d-flex">
            <Link to="/login" className="btn btn-outline-light me-2">
              Login
            </Link>

            <Link to="/signup" className="btn btn-warning text-dark fw-semibold">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Menubar;