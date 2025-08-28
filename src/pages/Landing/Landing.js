import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // For page navigation
import "./Landing.css";

const App = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate(); // initialize navigation

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      console.log("Email submitted:", email);
    }
  };

  return (
    <div className="app">
      {/* Hero Section */}
      <header className="hero">
        <div className="container">
          <h1>Queriesfreak</h1>
          <p>
            Our SQL-powered landing template works on all devices, so you only
            have to set it up once, and get beautiful results forever.
          </p>
          <div className="cta-buttons">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/login")} // redirect to login
            >
              Login
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/signup")} // redirect to signup
            >
              Sign Up
            </button>
          </div>
          <div className="database-animation">
            <div className="table">
              <div className="row header">
                <div className="cell">ID</div>
                <div className="cell">Name</div>
                <div className="cell">Status</div>
              </div>
              <div className="row">
                <div className="cell">001</div>
                <div className="cell">Users</div>
                <div className="cell">Online</div>
              </div>
              <div className="row">
                <div className="cell">002</div>
                <div className="cell">Products</div>
                <div className="cell">Synced</div>
              </div>
            </div>
          </div>
        </div>
      </header>  
      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="feature">
            <div className="icon">⚡</div>
            <h3>Be Productive</h3>
            <p>
              Fermentum posuere urna nec tincidunt praesent semper feugiat
              nibh. A arcu cursus vitae congue mauris.
            </p>
          </div>
          <div className="feature">
            <div className="icon">🔄</div>
            <h3>Sync Data</h3>
            <p>
              Fermentum posuere urna nec tincidunt praesent semper feugiat
              nibh. A arcu cursus vitae congue mauris.
            </p>
          </div>
          <div className="feature">
            <div className="icon">🔒</div>
            <h3>Secure SQL</h3>
            <p>
              Fermentum posuere urna nec tincidunt praesent semper feugiat
              nibh. A arcu cursus vitae congue mauris.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <h2>Join Our Database</h2>
          {submitted ? (
            <div className="success-message">
              <p>
                ✅ Thanks for subscribing! We've added your email to our
                database.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="email-form">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Queriesfreak. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
