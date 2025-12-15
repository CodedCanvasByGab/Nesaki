import "./About.css";

const AboutPage = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="about-page fade-in">
      {/* Header omitted */}

      {/* Logo Section */}
      <div className="logo-section">
        <img
          src="/images/nesaki_LOGO-RED_PNG.png"
          alt="Nesaki logo"
          width="200"
          height="80"
          className="logo-image"
        />
      </div>

      {/* Bio Section */}
      <div className="bio-section-wrapper">
        <div className="bio-content">
          <p>
            <strong>Nesaki18</strong>, also known as <strong>Nesaki</strong>, is
            a freelance illustrator who specializes in anime-style fan art and
            original character illustrations.
          </p>
          <p>
            Since starting their digital art journey in 2018, they’ve developed
            a soft-shaded, expressive style that brings characters to life with
            charm and emotion. Their work often features fan favorites from
            Genshin Impact, Kaiju No. 8, and VTubers (Virtual Youtubers).
          </p>
          <p>
            In November 2021, Nesaki began accepting commissions, collaborating
            with streamers and content creators to create illustrations, assets,
            and more.
          </p>
          <p>
            Beyond illustration, Nesaki enjoys creating covers and editing
            simple music videos (MVs), where they showcase their versatility in
            illustration, editing, mixing, and vocals.
          </p>
          <p>
            Their notable projects include illustrating Vtuber Wing and Tail
            Assets for Bazeelle (2023), and creating the artwork featured in the
            music video cover for Dreamy Etude's "【Kazoo Cover】 Catch You
            Catch Me - Cardcaptor Sakura OP (Dreamy Etude ver.)" in 2025.
          </p>
          <p>
            They’re active on platforms like Twitter, Facebook, Pixiv, VGen, and
            Cara, where they share both fan art and original designs.
          </p>
          <p>
            For inquiries, commissions, or just to explore their portfolio, feel
            free to check out their pages and follow their artistic journey!
          </p>
        </div>
      </div>

      {/* Profile Section */}
      <div className="profile-section">
        <img
          src="/images/Copy of nesaki_icon.png"
          alt="profile icon"
          className="profile-icon"
          width="64"
          height="64"
        />
        <p className="profile-name">Nesaki</p>
        <p className="profile-email">
          <a href="mailto:nesaki18@gmail.com">nesaki18@gmail.com</a>
        </p>

        {/* --- NEW SOCIAL MEDIA LINKS --- */}
        <div className="footer-social-links text-black">
          <a
            href="https://x.com/nesaki18?s=21"
            target="_blank"
            rel="noreferrer"
            aria-label="X (Twitter)"
          >
            {/* SVG Logic: Added fill="currentColor" so it changes color with CSS */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 248 204"
              className="social-icon twitter-icon"
              fill="currentColor"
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
        {/* --- END SOCIAL MEDIA LINKS --- */}

        {/* Return to Top Button */}
        <div className="return-top-container">
          <button
            onClick={scrollToTop}
            className="return-top-button"
            type="button"
          >
            RETURN TO TOP
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
