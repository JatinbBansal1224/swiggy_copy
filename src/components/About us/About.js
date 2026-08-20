// ! AI

import React from "react";
import "./About.css";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">ABOUT US</span>

          <h1>
            Good food.
            <br />
            <span>Great mood.</span>
          </h1>

          <p>
            Discover delicious food from your favorite restaurants and
            get it delivered right to your doorstep.
          </p>

          <Link to={"/"}><button className="explore-btn">
            Explore Food
          </button></Link>
        </div>

        <div className="about-hero-image">
          <div className="food-circle">
            🍕
          </div>

          <div className="floating-food food-one">🍔</div>
          <div className="floating-food food-two">🍟</div>
          <div className="floating-food food-three">🥤</div>
          <div className="floating-food food-four">🍰</div>
        </div>
      </section>


      {/* What We Do */}
      <section className="what-section">
        <div className="section-heading">
          <span>OUR EXPERIENCE</span>
          <h2>Everything you need to enjoy good food</h2>
          <p>
            From discovering restaurants to enjoying your favorite meal,
            we make the entire experience simple and convenient.
          </p>
        </div>

        <div className="experience-cards">

          <div className="experience-card">
            <div className="experience-icon">🍽️</div>
            <h3>Discover</h3>
            <p>
              Explore a wide variety of restaurants, cuisines and
              delicious dishes around you.
            </p>
          </div>

          <div className="experience-card">
            <div className="experience-icon">🛵</div>
            <h3>Order</h3>
            <p>
              Select your favorite dishes and place your order with
              just a few simple clicks.
            </p>
          </div>

          <div className="experience-card">
            <div className="experience-icon">❤️</div>
            <h3>Enjoy</h3>
            <p>
              Sit back, relax and enjoy your favorite food delivered
              straight to your doorstep.
            </p>
          </div>

        </div>
      </section>


      {/* Why Choose Us */}
      <section className="why-section">

        <div className="why-image">
          <div className="why-food-card">
            <span>🍜</span>
            <div>
              <strong>Delicious food</strong>
              <small>Just the way you like it</small>
            </div>
          </div>

          <div className="why-main-emoji">
            🥘
          </div>
        </div>

        <div className="why-content">
          <span className="section-label">WHY CHOOSE US</span>

          <h2>
            Making food discovery
            <br />
            <span>simple & enjoyable.</span>
          </h2>

          <p>
            We bring restaurants, food lovers and technology together
            to create a smooth and enjoyable food ordering experience.
          </p>

          <div className="why-list">

            <div className="why-item">
              <div className="why-icon">⚡</div>
              <div>
                <h3>Fast & Simple</h3>
                <p>Find and order your favorite food effortlessly.</p>
              </div>
            </div>

            <div className="why-item">
              <div className="why-icon">🍴</div>
              <div>
                <h3>Wide Variety</h3>
                <p>Discover different cuisines and restaurants.</p>
              </div>
            </div>

            <div className="why-item">
              <div className="why-icon">💰</div>
              <div>
                <h3>Great Value</h3>
                <p>Find delicious meals that fit your preferences.</p>
              </div>
            </div>

          </div>
        </div>

      </section>


      {/* Stats */}
      <section className="stats-section">

        <div className="stat">
          <h2>100+</h2>
          <p>Restaurants</p>
        </div>

        <div className="stat">
          <h2>500+</h2>
          <p>Food Items</p>
        </div>

        <div className="stat">
          <h2>20+</h2>
          <p>Cuisines</p>
        </div>

        <div className="stat">
          <h2>∞</h2>
          <p>Food Memories</p>
        </div>

      </section>


      {/* Developer / Project Section */}
      <section className="project-section">

        <div className="project-content">

          <span className="section-label">THE PROJECT</span>

          <h2>
            Built with
            <span> React ❤️</span>
          </h2>

          <p>
            This project is a frontend recreation of a modern food
            delivery platform, built as part of my journey into
            React development.
          </p>

          <p>
            The goal was to understand how real-world React
            applications are structured, how components communicate,
            how APIs are consumed and how users interact with a
            modern food ordering interface.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>React Router</span>
            <span>API Integration</span>
          </div>

        </div>

        <div className="developer-card">

          <div className="developer-avatar">
            JB
          </div>

          <span>DEVELOPED BY</span>

          <h3>Jatin Bansal</h3>

          <p>
            Computer Science Student
            <br />
            Frontend Developer
          </p>

          <div className="developer-line"></div>

          <small>
            Built with curiosity, code & lots of ☕
          </small>

        </div>

      </section>


      {/* CTA */}
      <section className="about-cta">

        <div>
          <span>READY TO EXPLORE?</span>

          <h2>
            Your next favorite meal
            <br />
            is waiting for you.
          </h2>

          <button className="cta-btn">
            Explore Restaurants →
          </button>
        </div>

      </section>

    </div>
  );
};

export default About;