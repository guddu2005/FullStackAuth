import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <section className="bg-dark text-white py-5">
      <div className="container">
        <div className="row align-items-center min-vh-75">

          {/* Left Content */}
          <div className="col-lg-6">
            <span className="badge bg-warning text-dark mb-3 fs-6">
              Secure Authentication System
            </span>

            <h1 className="display-4 fw-bold mb-3">
              Welcome to <span className="text-warning">Authify</span>
            </h1>

            <p className="lead text-light mb-4">
              Build secure authentication with Email Verification,
              JWT Login, Password Reset, and modern user management
              using <strong>React</strong> & <strong>Spring Boot</strong>.
            </p>

            <div className="d-flex flex-wrap gap-3">
              <Link to="/signup" className="btn btn-warning btn-lg">
                <i className="bi bi-person-plus-fill me-2"></i>
                Get Started
              </Link>

              <Link to="/login" className="btn btn-outline-light btn-lg">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Login
              </Link>
            </div>

            <div className="mt-5 d-flex gap-4">
              <div>
                <h3 className="text-warning fw-bold">100%</h3>
                <small>Secure Authentication</small>
              </div>

              <div>
                <h3 className="text-warning fw-bold">JWT</h3>
                <small>Token Based Login</small>
              </div>

              <div>
                <h3 className="text-warning fw-bold">24/7</h3>
                <small>Reliable Access</small>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <div
              className="bg-white rounded-4 shadow-lg p-5 d-inline-block"
              style={{ maxWidth: "450px" }}
            >
              <i
                className="bi bi-shield-lock-fill text-warning"
                style={{ fontSize: "6rem" }}
              ></i>

              <h3 className="mt-4 text-dark fw-bold">
                Secure Login
              </h3>

              <p className="text-secondary">
                Email Verification • JWT Authentication • Password Reset • Modern Security
              </p>

              <div className="d-grid gap-3 mt-4">
                <button className="btn btn-success">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  Email Verified
                </button>

                <button className="btn btn-primary">
                  <i className="bi bi-key-fill me-2"></i>
                  JWT Protected
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Header;