import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { AuthModal } from "./Modal.jsx";
import "./Navbar.css";
const LogoutConfirmationModal = ({
  isOpen,
  onClose,
  onConfirmLogout,
  isAdmin,
}) => {
  if (!isOpen) return null;

  const message = isAdmin
    ? "Are you sure you want to log out of the Admin Panel?"
    : "Are you sure you want to log out?";

  return (
    <div className="modal-overlay">
      <div
        className="logout-confirm-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title is displayed first */}
        <h3 className="confirmation-modal-header">Confirm Log Out</h3>

        {/* Message text is displayed second */}
        <p className="confirmation-modal-text">{message}</p>

        {/* Buttons are displayed last */}
        <div className="confirmation-modal-actions">
          <button
            type="button"
            onClick={onClose}
            className="modal-button confirm-button-cancel"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirmLogout}
            className="modal-button modal-button-update"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ headerImage = "/images/NESAKI18.png" }) => {
  const { user, logout, isAdmin } = useAuth();
  const { pathname } = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [modalOpen, setModalOpen] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const onConfirmLogout = () => {
    logout();
    setModalOpen(null);
    setShowDropdown(false);
    setShowLogoutModal(false);
  };

  const handleLogoutClick = () => {
    setShowDropdown(false);
    setShowLogoutModal(true);
  };

  const handleCloseLogoutModal = () => {
    setShowLogoutModal(false);
  };

  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabsRef = useRef({});

  const publicNavLinks = [
    { name: "HOME", path: "/" },
    { name: "PORTFOLIO", path: "/portfolio" },
    { name: "SERVICES", path: "/services" },
    { name: "WAITLIST", path: "/waitlist" },
    { name: "COMMISSION FORM", path: "/commission" },
    { name: "ABOUT", path: "/about" },
  ];

  const adminNavLinks = [
    { name: "EDIT SERVICES", path: "/admin/editservices" },
    { name: "EDIT WAITLIST", path: "/admin/editwaitlist" },
  ];

  const getActiveNavLinks = () => {
    if (isAdmin) return adminNavLinks;
    if (user) {
      return publicNavLinks.map((link) => {
        if (link.path === "/") return { ...link, path: "/registered/home" };
        return { ...link, path: `/registered${link.path}` };
      });
    }
    return publicNavLinks;
  };

  const activeNavLinks = getActiveNavLinks();

  const isLinkActive = (path) => {
    if (pathname === path) return true;
    if (path === "/" && pathname === "/registered/home") return true;
    if (path === "/registered/home" && pathname === "/") return true;

    const publicPath = path.startsWith("/registered")
      ? path.substring(11)
      : path;
    const registeredPath = path.startsWith("/registered")
      ? path
      : `/registered${path}`;
    return pathname === publicPath || pathname === registeredPath;
  };

  useEffect(() => {
    const updateIndicator = () => {
      const activeLinkObj = activeNavLinks.find((link) =>
        isLinkActive(link.path)
      );

      if (activeLinkObj && tabsRef.current[activeLinkObj.path]) {
        const currentTab = tabsRef.current[activeLinkObj.path];
        setIndicatorStyle({
          left: currentTab.offsetLeft,
          width: currentTab.clientWidth,
        });
      }
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);

    return () => window.removeEventListener("resize", updateIndicator);
  }, [pathname, user, isAdmin, activeNavLinks]);

  return (
    <>
      <header className="navbar-header" style={{ backgroundColor: "#c5062e" }}>
        <div className="header-banner">
          <img
            src={headerImage}
            alt="header"
            className="header-img"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </header>

      <nav className="navbar-main" role="navigation">
        <div className="nav-links-container">
          {activeNavLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              ref={(el) => (tabsRef.current[link.path] = el)}
              className={`nav-link-base ${
                isLinkActive(link.path)
                  ? "nav-link-active"
                  : "nav-link-inactive"
              }`}
              onClick={() => setShowDropdown(false)}
            >
              {link.name}
            </Link>
          ))}

          {/* THE MAGIC SLIDING LINE */}
          <span
            className="active-tab-indicator"
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
          />
        </div>

        {/* Icons & Dropdown */}
        <div className="navbar-actions">
          <div className="user-dropdown-wrapper">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="user-icon-button"
            >
              <i className="fas fa-user"></i>
            </button>

            {showDropdown && (
              <div
                className="user-dropdown-menu"
                onBlur={() => setShowDropdown(false)}
                tabIndex={-1}
              >
                <ul>
                  {!user && !isAdmin && (
                    <>
                      <li>
                        <button
                          onClick={() => {
                            setModalOpen("register");
                            setShowDropdown(false);
                          }}
                          className="dropdown-button"
                        >
                          Register
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => {
                            setModalOpen("login");
                            setShowDropdown(false);
                          }}
                          className="dropdown-button"
                        >
                          Log In
                        </button>
                      </li>
                      {/* 👇 NEW ADMIN LOGIN BUTTON */}
                      <li className="admin-login-item">
                        <button
                          onClick={() => {
                            setModalOpen("admin-login");
                            setShowDropdown(false);
                          }}
                          className="dropdown-button admin-btn"
                        >
                          Log In as Admin
                        </button>
                      </li>
                    </>
                  )}
                  {(user || isAdmin) && (
                    <li>
                      {/* 👇 UPDATED: Open the confirmation modal */}
                      <button
                        onClick={handleLogoutClick}
                        className="dropdown-button"
                      >
                        Log Out
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Auth Modal (Login/Register) */}
      <AuthModal modalOpen={modalOpen} setModalOpen={setModalOpen} />

      {/* NEW: Logout Confirmation Modal */}
      <LogoutConfirmationModal
        isOpen={showLogoutModal}
        onClose={handleCloseLogoutModal}
        onConfirmLogout={onConfirmLogout}
        isAdmin={isAdmin}
      />
    </>
  );
};

export default Navbar;
