// src/pages/Home.jsx (FULLY UPDATED)

import { useEffect } from "react";
import "./Home.css";

const Home = () => {
  const getAssetPath = (filename) => `/images/${filename}`;
  const getExternalImagePath = (url) => url;

  useEffect(() => {
    if (window.imageMapResize) {
      window.imageMapResize();
    } else {
      console.warn(
        "imageMapResize not found. Image map might not be responsive."
      );
    }
  }, []);

  const featuredWorksData = [
    {
      title: "Scaramouche in Sailor Uniform",
      date: "February, 2025",
      service: "Full Body Art",
      filename: "featured1.png",
    },
    {
      title: "Achlys (Passion Allister OC)",
      date: "July, 2024",
      service: "Full Body Art",
      filename: "featured2.png",
    },
    {
      title: "Nesaki (Be My Guest - Azari) MV Art ",
      date: "May, 2024",
      service: "Headshot Art",
      filename: "featured3.png",
    },
    {
      title: "Hatsune Miku - The World is Mine Art",
      date: "September, 2025",
      service: "Headshot Art",
      filename: "featured4.png",
    },
  ];

  const commissionedWorksData = [
    {
      title: "Dreamy Etude Magical Kazoo Girl",
      date: "January, 2025",
      service: "Half Body Art",
      filename: "commissioned1.png",
    },
    {
      title: "Wren Birthday Art",
      date: "December, 2024",
      service: "Full Body Art",
      filename: "commissioned2.png",
    },
    {
      title: "Dreamy Etude Bunny Maid",
      date: "January, 2025",
      service: "Headshot Art",
      filename: "commissioned3.png",
    },
    {
      title: "Bday Art Surprise by Cat",
      date: "April, 2024",
      service: "Half Body Art",
      filename: "commissioned4.png",
    },
    {
      title: "Jumbo with Hotdogs",
      date: "December, 2023",
      service: "Pet Drawing",
      filename: "dogcom2.png",
    },
    {
      title: "The Three Musketeers",
      date: "December, 202",
      service: "Pet Drawing",
      filename: "dogcom1.png",
    },
  ];

  return (
    <div className="portfolio-page">
      {/* --- HERO SPLIT SECTION (Unchanged) --- */}
      <section className="hero-split-container">
        {/* LEFT: The Big Image (Single Image) */}
        <div className="hero-img-side">
          <img
            src={getAssetPath("showcase.png")}
            alt="Art Showcase"
            className="hero-full-img"
          />
        </div>

        {/* RIGHT: The Red Info Panel */}
        <div className="hero-info-side">
          <div className="info-content">
            <p className="intro-text">
              <strong>Nesaki18</strong>, also known as <em>Nesaki</em>, is a
              freelance illustrator who specializes in anime-style fan art and
              original character illustrations.
            </p>

            <div className="specialties-box">
              <p className="specialty-label">Specializes in:</p>
              <ul className="specialty-list">
                <li>Character Anime Art</li>
                <li>Pixel Art</li>
                <li>Streaming Assets</li>
                <li>Animation</li>
                <li>Pet drawing</li>
              </ul>
            </div>
          </div>

          {/* The Chibi Character */}
          <div className="chibi-wrapper">
            <img
              src={getAssetPath("hi_im_Nesaki2.png")}
              alt="Chibi Nesaki"
              className="chibi-img"
            />
          </div>
        </div>
      </section>

      {/* --- FEATURED SECTION (Updated) --- */}
      <section className="featured-section bg-black">
        <h2
          className="section-title text-white"
          style={{ fontFamily: "'Canva Sans', sans-serif" }}
        >
          FEATURED WORKS
        </h2>

        {/* --- MAPPING OVER IMAGES --- */}
        {featuredWorksData.map((item, index) => (
          <div key={index} className="featured-item-wrapper">
            <img
              src={getAssetPath(item.filename)}
              alt={item.title}
              className="featured-image"
            />
            {/* HOVER OVERLAY for Image */}
            <div className="hover-overlay">
              <div className="hover-details">
                <h3>{item.title}</h3>
                <p>Date: {item.date}</p>
                <p>Service: {item.service}</p>
              </div>
            </div>
          </div>
        ))}

        {/* --- WRAP FEATURED VIDEO IN HOVER STRUCTURE --- */}
        <div className="featured-item-wrapper">
          <video className="featured-video" autoPlay muted loop>
            <source src={getAssetPath("FEATURED VID.mp4")} type="video/mp4" />
          </video>
          {/* HOVER OVERLAY for Video */}
          <div className="hover-overlay">
            <div className="hover-details">
              <h3>Raya Masskmania TechFest 2.0</h3>
              <p>Date: March, 2025</p>
              <p>Service: Pixel</p>
            </div>
          </div>
        </div>
        {/* --- END VIDEO WRAPPER --- */}
      </section>

      {/* --- COMMISSIONED SECTION (UPDATED FOR HOVER) --- */}
      <section
        className="commissioned-section"
        style={{ backgroundColor: "#ff718f" }}
      >
        <h1
          className="section-title text-white"
          style={{ fontFamily: "'Canva Sans', sans-serif" }}
        >
          COMMISSIONED WORKS
        </h1>
        <div className="commissioned-grid">
          {/* MAPPING COMMISSIONED IMAGES WITH HOVER WRAPPER */}
          {commissionedWorksData.map((item, index) => (
            <div
              key={index}
              className="featured-item-wrapper commissioned-item-wrapper"
            >
              <img
                src={getAssetPath(item.filename)}
                alt={item.title}
                className="commissioned-img"
                height="220"
                width="180"
              />
              <div className="hover-overlay">
                <div className="hover-details">
                  <h3>{item.title}</h3>
                  <p>Date: {item.date}</p>
                  <p>Service: {item.service}</p>
                </div>
              </div>
            </div>
          ))}

          {/* COMMISSIONED VIDEO WITH HOVER WRAPPER */}
          <div className="featured-item-wrapper commissioned-video-wrapper">
            <video className="commissioned-video" autoPlay muted loop>
              <source
                src={getAssetPath("Commissioned VID.mp4")}
                type="video/mp4"
              />
            </video>
            <div className="hover-overlay">
              <div className="hover-details">
                <h3>Bazelle Vtuber Wing Asset R2G</h3>
                <p>Date: August, 2023</p>
                <p>Service: Vtuber Asset</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER (Unchanged) --- */}
      <div className="footer-contact-section bg-white min-h-screen">
        <div className="footer-content">
          <img
            alt="profile"
            className="footer-profile-img"
            height="64"
            src={getAssetPath("Copy of nesaki_icon.png")}
            width="64"
          />
          <p className="footer-name text-black">Nesaki</p>
          <p className="footer-email text-black">
            <a href="mailto:nesaki18@gmail.com">nesaki18@gmail.com</a>
          </p>

          <div className="footer-social-links text-black">
            <a
              href="https://x.com/nesaki18?s=21"
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 248 204"
                className="social-icon twitter-icon"
              >
                <path d="M65.2 1.1h41.2l41.8 57.5 41.7-57.5h41.2l-62.4 84.5 66.3 88.4h-41.3l-45.6-60.7-45.7 60.7H66.2l66.3-88.4z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/nesaki18?igsh=YmFqZDNueTUxZ2Iy"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram social-icon" />
            </a>
            <a
              href="https://www.facebook.com/nesakiii"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f social-icon" />
            </a>
            <a
              href="https://www.tiktok.com/@nesaki18?_t=ZS-8vu1FhGVWAp&_r=1"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <i className="fab fa-tiktok social-icon" />
            </a>
          </div>

          <div className="footer-return-btn-container">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="footer-return-btn"
              type="button"
            >
              RETURN TO TOP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
