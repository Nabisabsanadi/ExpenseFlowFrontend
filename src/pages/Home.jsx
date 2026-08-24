import React from "react";
import { Link } from "react-router-dom";
// import "./Home.css";

export default function Home() {
  return (
    <div className="landing-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span>₹</span> FinTrack
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>

          <Link to="/login" className="login-btn">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">

          <div className="badge">
            💰 Smart Finance Management
          </div>

          <h1>
            Manage Your Money.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Track your income, expenses and savings in one simple place.
            Take control of your finances and make smarter money decisions.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="start-btn">
              Get Started →
            </Link>

            <a href="#features" className="learn-btn">
              Learn More
            </a>
          </div>

        </div>

        {/* Simple Illustration */}
        <div className="hero-visual">
          <div className="circle-bg"></div>

          <div className="money-symbol">
            ₹
          </div>

          <div className="floating-item item-one">
            <span>📈</span>
            <div>
              <small>Income</small>
              <strong>Growing</strong>
            </div>
          </div>

          <div className="floating-item item-two">
            <span>💳</span>
            <div>
              <small>Expenses</small>
              <strong>Tracked</strong>
            </div>
          </div>

          <div className="floating-item item-three">
            <span>🎯</span>
            <div>
              <small>Goals</small>
              <strong>Achieve More</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">

        <div className="feature">
          <div className="feature-icon">💳</div>
          <h3>Track Expenses</h3>
          <p>
            Easily track where your money is going.
          </p>
        </div>

        <div className="feature">
          <div className="feature-icon">📊</div>
          <h3>View Analytics</h3>
          <p>
            Understand your spending with simple insights.
          </p>
        </div>

        <div className="feature">
          <div className="feature-icon">🎯</div>
          <h3>Set Goals</h3>
          <p>
            Create savings goals and achieve them faster.
          </p>
        </div>

      </section>

      {/* CTA */}
      <section className="cta" id="about">
        <h2>Start managing your money smarter.</h2>

        <p>
          Simple. Secure. Powerful.
        </p>

        <Link to="/register">
          Start For Free →
        </Link>
      </section>

      {/* Footer */}
      <footer>
        <strong>₹ FinTrack</strong>

        <span>
          © 2026 FinTrack. All rights reserved.
        </span>
      </footer>

    </div>
  );
}