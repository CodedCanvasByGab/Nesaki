import { useEffect, useState } from "react";
import "./Portfolio.css";
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="modal-close-btn">
          &times;
        </button>
        {title && <h2 className="modal-title">{title}</h2>}
        {children}
      </div>
    </div>
  );
};

const Portfolio = () => {
  const [openRegister, setOpenRegister] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [openAdmin, setOpenAdmin] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [modalImageUrl, setModalImageUrl] = useState("");

  const getImagePath = (filename) => `/images/${filename}`;
  const getExternalImagePath = (url) => url;

  useEffect(() => {
    if (window.imageMapResize) {
      window.imageMapResize();
    }
  }, []);

  const handleScrollToSection = (e, id) => {
    e.preventDefault(); // Stops the instant jump
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openImageModalHandler = (url) => {
    setModalImageUrl(url);
    setShowImageModal(true);
  };

  const closeModalHandler = () => {
    setShowImageModal(false);
    setModalImageUrl("");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setOpenRegister(false);
  };
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setOpenLogin(false);
  };
  const handleAdminLoginSubmit = (e) => {
    e.preventDefault();
    setOpenAdmin(false);
  };

  const galleryCategories = [
    {
      id: "headshot-gallery",
      text: "Standard",
      img: getImagePath("headshot_sample6.png"),
    },
    { id: "pixel-gallery", text: "Pixel", img: getImagePath("pixel_icon.png") },
    { id: "chibi-gallery", text: "Chibi", img: getImagePath("chibi7.jpg") },
    {
      id: "others-gallery",
      text: "Others",
      img: getImagePath("others_icon.jpg"),
    },
  ];

  return (
    <div className="portfolio-page">
      {/* --- MODALS --- */}
      <Modal
        isOpen={openRegister}
        onClose={() => setOpenRegister(false)}
        title="Register"
      >
        <div className="modal-content-flex">
          <div className="modal-img-container">
            <img
              src={getImagePath("commform.png")}
              alt="Register"
              className="modal-img"
            />
          </div>
          <div className="modal-form-area">
            <form onSubmit={handleRegisterSubmit}>
              <label className="form-label">Username</label>
              <input type="text" className="form-input" required />
              <label className="form-label">Email</label>
              <input type="email" className="form-input" required />
              <label className="form-label">Password</label>
              <input type="password" className="form-input mb-4" required />
              <button type="submit" className="form-submit-btn">
                Create
              </button>
            </form>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={openLogin}
        onClose={() => setOpenLogin(false)}
        title="Log In"
      >
        <div className="modal-content-flex">
          <div className="modal-img-container login-img-container">
            <img
              src={getImagePath("commform.png")}
              alt="Login"
              className="modal-img login-img"
            />
          </div>
          <div className="modal-form-area login-form-area">
            <form onSubmit={handleLoginSubmit}>
              <label className="form-label">Username</label>
              <input type="text" className="form-input" required />
              <label className="form-label">Password</label>
              <input type="password" className="form-input mb-4" required />
              <button type="submit" className="form-submit-btn">
                Log In
              </button>
            </form>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={openAdmin}
        onClose={() => setOpenAdmin(false)}
        title="Admin Log In"
      >
        <div className="modal-content-flex">
          <div className="modal-img-container admin-img-container">
            <img
              src={getImagePath("nesaki_LOGO-RED_PNG.png")}
              alt="Admin"
              className="modal-img admin-img"
            />
          </div>
          <div className="modal-form-area">
            <form onSubmit={handleAdminLoginSubmit}>
              <label className="form-label">Admin Username</label>
              <input type="text" className="form-input admin-input" />
              <label className="form-label">Admin Password</label>
              <input type="password" className="form-input mb-4 admin-input" />
              <button type="submit" className="form-submit-btn">
                Admin Log In
              </button>
            </form>
          </div>
        </div>
      </Modal>

      {/* --- GALLERY CONTENT --- */}
      <div className="canva-font">
        {/* Gallery Tabs (PILL BUTTONS) */}
        <section className="gallery-nav-section">
          {galleryCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="gallery-nav-link"
              // 👇 THIS HANDLER ADDS THE SMOOTH SCROLL EFFECT
              onClick={(e) => handleScrollToSection(e, cat.id)}
            >
              <div className="gallery-nav-item">
                <img alt={cat.text} className="gallery-nav-img" src={cat.img} />
                <span className="gallery-nav-label">{cat.text}</span>
              </div>
            </a>
          ))}
        </section>

        {/* HEAD SHOT Gallery */}
        <section
          id="headshot-gallery"
          className="gallery-section"
          style={{ backgroundColor: "#ff718f" }}
        >
          <h2 className="gallery-title">HEAD SHOT</h2>
          <div className="gallery-row">
            {[
              "headshot_sample2.png",
              "headshot_sample7.png",
              "headshot_sample1.png",
              "headshot_sample6.png",
              "headshot_sample4.png",
            ].map((img, index) => (
              <img
                key={index}
                alt={`headshot ${index}`}
                className="gallery-img-standard"
                src={getImagePath(img)}
                onClick={() => openImageModalHandler(getImagePath(img))}
              />
            ))}
          </div>
        </section>

        {/* HALF-BODY Gallery */}
        <section
          className="gallery-section"
          style={{ backgroundColor: "#c5062e" }}
        >
          <h2
            className="gallery-title"
            style={{ fontFamily: "'Canva Sans', sans-serif" }}
          >
            HALF-BODY
          </h2>
          <div className="gallery-row">
            {[
              "halfbody_sample3.png",
              "halfbody_sample4.png",
              "halfbody_sample7.png",
              "halfbody_sample10.png",
            ].map((img, index) => (
              <img
                key={index}
                alt={`halfbody ${index}`}
                className="gallery-img-standard"
                src={getImagePath(img)}
                onClick={() => openImageModalHandler(getImagePath(img))}
              />
            ))}
          </div>
        </section>

        {/* FULL BODY Gallery */}
        <section
          className="gallery-section"
          style={{ backgroundColor: "#000000" }}
        >
          <h2 className="gallery-title">FULL BODY</h2>
          <div className="gallery-row">
            {[
              "fullbody_sample2.png",
              "fullbody_sample.png",
              "fullbody_sample3.png",
              "fullbody_sample7.png",
            ].map((img, index) => (
              <img
                key={index}
                alt={`fullbody ${index}`}
                className="gallery-img-standard"
                src={getImagePath(img)}
                onClick={() => openImageModalHandler(getImagePath(img))}
              />
            ))}
          </div>
        </section>

        {/* PIXEL ART Gallery */}
        <section
          id="pixel-gallery"
          className="gallery-section"
          style={{ backgroundColor: "#ff718f" }}
        >
          <h2 className="gallery-title">PIXEL ART</h2>
          <div className="gallery-row">
            <video className="gallery-video-wide" autoPlay muted loop>
              <source src={getImagePath("insert_coin.mp4")} type="video/mp4" />
            </video>
            {["pixel_sample2.gif", "PIXEL_SAMPLE1.gif"].map((gif, index) => (
              <img
                key={`gif-${index}`}
                alt={`pixel ${index}`}
                className="gallery-img-standard"
                src={getImagePath(gif)}
                onClick={() => openImageModalHandler(getImagePath(gif))}
              />
            ))}
          </div>
          <div className="gallery-row">
            {["pixel_sample3.png", "pixel_sample4.jpg"].map((img, index) => (
              <img
                key={`img-${index}`}
                alt={`pixel ${index}`}
                className="gallery-img-standard-wide"
                src={getImagePath(img)}
                onClick={() => openImageModalHandler(getImagePath(img))}
              />
            ))}
          </div>
        </section>

        {/* CHIBI ART Gallery */}
        <section
          id="chibi-gallery"
          className="gallery-section"
          style={{ backgroundColor: "#000000" }}
        >
          <h2 className="gallery-title">CHIBI ART</h2>
          <div className="gallery-row">
            {["chibi8.png", "chibi1.png", "chibi3.png"].map((img, index) => (
              <img
                key={`chibi-${index}`}
                alt={`chibi ${index}`}
                className="gallery-img-standard-wide"
                src={getImagePath(img)}
                onClick={() => openImageModalHandler(getImagePath(img))}
              />
            ))}
          </div>
          <div className="gallery-row">
            {["flaywan2.png", "chibi2.png", "flayday.png"].map((img, index) => (
              <img
                key={`chibi-2-${index}`}
                alt={`chibi-2 ${index}`}
                className="gallery-img-standard-wide"
                src={getImagePath(img)}
                onClick={() => openImageModalHandler(getImagePath(img))}
              />
            ))}
          </div>
        </section>

        {/* OTHERS Gallery */}
        <section id="others-gallery" className="gallery-section bg-white">
          <h2 className="gallery-title text-black">OTHERS</h2>
          <div className="gallery-row-mb">
            {["pet_sample1.png", "pet_sample2.png"].map((img, index) => (
              <img
                key={`other-${index}`}
                alt={img}
                className="gallery-img-standard-wide"
                src={getImagePath(img)}
                onClick={() => openImageModalHandler(getImagePath(img))}
              />
            ))}
          </div>
          <div className="gallery-row-mb">
            <img
              alt="pet_sample5"
              className="gallery-img-standard-wide"
              src={getImagePath("pet_sample5.jpg")}
              onClick={() =>
                openImageModalHandler(getImagePath("pet_sample5.jpg"))
              }
            />
            <video className="gallery-video-tall" autoPlay muted loop>
              <source
                src={getImagePath("Commissioned VID.mp4")}
                type="video/mp4"
              />
            </video>
          </div>
          <div className="gallery-row-mb">
            <img
              alt="bazeellewings"
              className="gallery-img-standard-wide mr-32"
              src={getImagePath("bazeellewings (1).jpg")}
              onClick={() =>
                openImageModalHandler(getImagePath("bazeellewings (1).jpg"))
              }
            />
            <img
              alt="others_sample2"
              className="gallery-img-standard-wide ml-10"
              src={getImagePath("others_sample2.png")}
              onClick={() =>
                openImageModalHandler(getImagePath("others_sample2.png"))
              }
            />
          </div>
          <div className="concept-art-container group-hover-opacity">
            <img
              src={getImagePath("concept_art1.png")}
              alt="concept art 1"
              className="concept-art-img opacity-100"
            />
            <img
              src={getImagePath("concept_art2.png")}
              alt="concept art 2"
              className="concept-art-img opacity-0"
            />
          </div>
        </section>

        {/* Full Image Modal */}
        {showImageModal && (
          <div className="modal-overlay" onClick={closeModalHandler}>
            <div
              className="full-img-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModalHandler}
                className="full-img-modal-close"
              >
                &times;
              </button>
              <img
                src={modalImageUrl}
                className="full-img-modal-img"
                alt="Full view"
              />
            </div>
          </div>
        )}

        {/* MOON ART Section */}
        <section
          className="moon-art-section"
          style={{ backgroundColor: "#000000" }}
        >
          <div className="moon-art-content">
            <img
              src={getExternalImagePath(
                "https://pbs.twimg.com/media/Gp9ChnsawAEvY0Q?format=jpg&name=4096x4096"
              )}
              useMap="#image-map"
              className="moon-art-img"
              alt="Nesaki Map"
            />
            <map name="image-map">
              <area
                alt="Moon"
                title="Moon"
                href="about.html"
                coords="1703,307,1610,241,1469,195,1292,204,1136,307,1011,504,1004,807,1119,1024,1355,1211,1555,1160,1725,1067,1808,941,1808,816,1701,924,1501,911,1342,826,1301,690,1303,546,1364,427,1449,339,1557,317,1654,346,1771,451,1751,368"
                shape="poly"
              />
              <area
                alt="Star"
                title="Star"
                href="../jygzy_cform/cform.html"
                coords="2285,193,2234,434,1983,541,2209,619,2278,880,2356,602,2604,551,2353,483"
                shape="poly"
              />
            </map>
            <div className="moon-art-text-box">
              <p>
                Want to know more about Nesaki?{" "}
                <span className="text-italic cursor-pointer">
                  Click on the moon
                </span>
                .
              </p>
              <p>
                Got a creative vision in mind?{" "}
                <span className="text-italic cursor-pointer">
                  Click on the biggest star to make a wish
                </span>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="footer-contact-section">
          <img
            alt="profile"
            className="footer-profile-img"
            height="64"
            src={getImagePath("Copy of nesaki_icon.png")}
            width="64"
          />
          <p className="footer-name">Nesaki</p>
          <p className="footer-email">
            <a href="mailto:nesaki18@gmail.com">nesaki18@gmail.com</a>
          </p>
          <div className="footer-social-links">
            <a
              href="https://x.com/nesaki18?s=21"
              target="_blank"
              aria-label="X"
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
              href="https://www.instagram.com/nesaki18"
              target="_blank"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram social-icon"></i>
            </a>
            <a
              href="https://www.facebook.com/nesakiii"
              target="_blank"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f social-icon"></i>
            </a>
            <a
              href="https://www.tiktok.com/@nesaki18"
              target="_blank"
              aria-label="TikTok"
            >
              <i className="fab fa-tiktok social-icon"></i>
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

export default Portfolio;
