import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../images/hero.jpg";

const CarosuelSlider = () => {
  return (
    <section className="home-hero">
      <img
        className="home-hero-image"
        src={heroImage}
        alt="Modern living room with premium furniture"
        fetchPriority="high"
        decoding="async"
      />
      <div className="home-hero-overlay" />
      <div className="container home-hero-container">
        <div className="home-hero-copy">
          <span className="home-eyebrow">Fresh finds for everyday living</span>
          <h1>Discover more.<br /><em>Love every detail.</em></h1>
          <p>Curated essentials, standout style, and prices worth talking about—all in one place.</p>
          <div className="home-hero-actions">
            <Link to="/shop" className="home-primary-button">Shop collection <span aria-hidden="true">→</span></Link>
            <Link to="/category/furniture" className="home-secondary-button">Explore furniture</Link>
          </div>
          <div className="home-trust">
            <span><b>4.9</b> customer rating</span>
            <span><b>Free</b> delivery over $100</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CarosuelSlider;
