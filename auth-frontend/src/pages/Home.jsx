import React from 'react';
import Header from '../components/Header';
import Menubar from '../components/Menubar';

function Home() {
  return (
    <div>
      <Menubar />
      <Header />

      {/* Features */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Choose Authify?</h2>
            <p className="text-muted">
              A modern authentication system built with React and Spring Boot.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 text-center p-4">
                <i className="bi bi-shield-check display-4 text-primary"></i>
                <h4 className="mt-3">Secure Authentication</h4>
                <p className="text-muted">
                  JWT-based authentication with strong password encryption.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 text-center p-4">
                <i className="bi bi-envelope-check display-4 text-success"></i>
                <h4 className="mt-3">Email Verification</h4>
                <p className="text-muted">
                  Verify user accounts securely using email OTP verification.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 text-center p-4">
                <i className="bi bi-key-fill display-4 text-warning"></i>
                <h4 className="mt-3">Password Recovery</h4>
                <p className="text-muted">
                  Reset forgotten passwords quickly and securely through email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h2 className="fw-bold text-warning">10K+</h2>
              <p>Registered Users</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-warning">99.9%</h2>
              <p>Server Uptime</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-warning">24/7</h2>
              <p>Authentication</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold text-warning">100%</h2>
              <p>Secure Access</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">About Authify</h2>
              <p className="text-muted">
                Authify is a modern authentication platform designed to provide
                secure login, email verification, JWT authentication, and
                password reset functionality. Built with React on the frontend
                and Spring Boot on the backend, it demonstrates best practices
                for developing secure web applications.
              </p>

              <button className="btn btn-warning mt-3">
                Learn More
              </button>
            </div>

            <div className="col-lg-6 text-center mt-4 mt-lg-0">
              <i
                className="bi bi-shield-lock-fill text-primary"
                style={{ fontSize: "12rem" }}
              ></i>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container text-center">
          <h5 className="fw-bold">Authify</h5>
          <p className="mb-2">
            Secure Authentication System using React & Spring Boot
          </p>

          <div className="d-flex justify-content-center gap-4 fs-4 mb-3">
            <i className="bi bi-github"></i>
            <i className="bi bi-linkedin"></i>
            <i className="bi bi-twitter-x"></i>
            <i className="bi bi-envelope-fill"></i>
          </div>

          <small className="text-secondary">
            © 2026 Authify. All Rights Reserved.
          </small>
        </div>
      </footer>
    </div>
  );
}

export default Home;