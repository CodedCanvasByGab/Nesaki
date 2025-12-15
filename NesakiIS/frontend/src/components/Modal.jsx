import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext.jsx";

const Modal = ({ children, isOpen = true, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="modal-overlay"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
      }}
      onMouseDown={onClose}
    >
      <div
        className="modal-content"
        style={{
          position: "relative",
          backgroundColor: "white",
          borderRadius: "0.5rem",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
          width: "90%",
          maxWidth: "800px",
          padding: "1.5rem",
        }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};

export const AuthModal = ({ modalOpen, setModalOpen }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showInvalidModal, setShowInvalidModal] = useState(false);
  const [showLoginDoneModal, setShowLoginDoneModal] = useState(false);
  const [showLoginInvalidModal, setShowLoginInvalidModal] = useState(false);
  const [showLoginUserNotFoundModal, setShowLoginUserNotFoundModal] =
    useState(false);
  const [loginSuccessPath, setLoginSuccessPath] = useState(null);
  const [loginSuccessIsAdmin, setLoginSuccessIsAdmin] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const type = modalOpen;
  const isOpen = !!modalOpen;

  const onClose = () => {
    setModalOpen(null);
    setShowSuccessModal(false);
    setShowInvalidModal(false);
    setShowLoginDoneModal(false);
    setShowLoginInvalidModal(false);
    setShowLoginUserNotFoundModal(false);
    setLoginSuccessPath(null);
    setLoginSuccessIsAdmin(false);
  };

  useEffect(() => {
    if (isOpen) {
      setUsername("");
      setEmail("");
      setPassword("");
      setError(null);
      setShowSuccessModal(false);
      setShowInvalidModal(false);
      setShowLoginDoneModal(false);
      setShowLoginInvalidModal(false);
      setShowLoginUserNotFoundModal(false);
      setLoginSuccessPath(null);
      setLoginSuccessIsAdmin(false);
    }
  }, [isOpen]);

  const isRegister = type === "register";
  const isAdminLogin = type === "admin" || type === "admin-login";

  const handleCloseRegisterDone = () => {
    setShowSuccessModal(false);
    onClose();
  };

  const handleCloseRegisterInvalid = () => {
    setShowInvalidModal(false);
    setError(null);
  };

  const handleCloseLoginDone = () => {
    setShowLoginDoneModal(false);
    if (loginSuccessPath) {
      navigate(loginSuccessPath);
    }
  };

  const handleCloseLoginInvalid = () => {
    setShowLoginInvalidModal(false);
    setError(null);
  };

  const handleCloseUserNotFound = () => {
    setShowLoginUserNotFoundModal(false);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setShowInvalidModal(false);
    setShowSuccessModal(false);
    setShowLoginDoneModal(false);
    setShowLoginInvalidModal(false);
    setShowLoginUserNotFoundModal(false);

    try {
      if (isRegister) {
        const res = await api.post("/users", { username, email, password });
        if (res.data.status === "success") {
          setModalOpen(null);
          setShowSuccessModal(true);
        }
      } else {
        const loginData = { username: username || email, password };
        const user = await login(loginData, isAdminLogin);

        if (user) {
          onClose();

          if (user.isAdmin) {
            setLoginSuccessPath("/admin/editservices");
            setLoginSuccessIsAdmin(true);
            setShowLoginDoneModal(true);
          } else if (!isAdminLogin) {
            setLoginSuccessPath("/");
            setLoginSuccessIsAdmin(false);
            setShowLoginDoneModal(true);
          } else {
            setError(
              "Invalid admin access or non-admin user trying to use admin login."
            );
          }
        }
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        "An unexpected error occurred.";

      if (isRegister && msg.toLowerCase().includes("already exists")) {
        setError("User or Email already taken.");
        setShowInvalidModal(true);
      } else if (isAdminLogin) {
        setError("Invalid Username or Password.");
        setShowLoginInvalidModal(true);
      } else if (msg.toLowerCase().includes("user not found")) {
        setError(
          "Account does not exist. Please try again or register a new account."
        );
        setShowLoginUserNotFoundModal(true);
      } else if (
        msg.toLowerCase().includes("invalid credentials") ||
        msg.toLowerCase().includes("login failed")
      ) {
        setError("Invalid Username or Password.");
        setShowLoginInvalidModal(true);
      } else {
        setError("An error occurred. Please try again.");
      }
    }
  };

  if (showLoginUserNotFoundModal) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
        onClick={handleCloseUserNotFound}
      >
        <div
          style={{
            position: "relative",
            backgroundColor: "white",
            borderRadius: "0.5rem",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
            width: "90%",
            maxWidth: "400px",
            padding: "2rem",
            textAlign: "center",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleCloseUserNotFound}
            style={{
              position: "absolute",
              top: "0.5rem",
              right: "0.5rem",
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              color: "#6b7280",
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h1 className="font-bold text-xl mb-2">User Not Found</h1>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            {error ||
              "Account does not exist. Please try again or register a new account."}
          </p>
          <button
            onClick={handleCloseUserNotFound}
            style={{
              background: "#b60f2a",
              color: "white",
              textTransform: "uppercase",
              fontWeight: "bold",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (showLoginDoneModal) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
        onClick={handleCloseLoginDone}
      >
        <div
          style={{
            position: "relative",
            backgroundColor: "white",
            borderRadius: "0.5rem",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
            width: "90%",
            maxWidth: "400px",
            padding: "2rem",
            textAlign: "center",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleCloseLoginDone}
            style={{
              position: "absolute",
              top: "0.5rem",
              right: "0.5rem",
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              color: "#6b7280",
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h1 className="font-bold text-xl mb-2">Successful!</h1>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            {loginSuccessIsAdmin
              ? "You are now logged in as an administrator."
              : "You are now logged in to your account."}
          </p>
          <button
            onClick={handleCloseLoginDone}
            style={{
              background: "#b60f2a",
              color: "white",
              textTransform: "uppercase",
              fontWeight: "bold",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (showLoginInvalidModal) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
        onClick={handleCloseLoginInvalid}
      >
        <div
          style={{
            position: "relative",
            backgroundColor: "white",
            borderRadius: "0.5rem",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
            width: "90%",
            maxWidth: "400px",
            padding: "2rem",
            textAlign: "center",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleCloseLoginInvalid}
            style={{
              position: "absolute",
              top: "0.5rem",
              right: "0.5rem",
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              color: "#6b7280",
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h1 className="font-bold text-xl mb-2">Incorrect!</h1>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            {error ||
              "Your username or password is incorrect. Please try again."}
          </p>
          <button
            onClick={handleCloseLoginInvalid}
            style={{
              background: "#b60f2a",
              color: "white",
              textTransform: "uppercase",
              fontWeight: "bold",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (showSuccessModal) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
        onClick={handleCloseRegisterDone}
      >
        <div
          style={{
            position: "relative",
            backgroundColor: "white",
            borderRadius: "0.5rem",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
            width: "90%",
            maxWidth: "400px",
            padding: "2rem",
            textAlign: "center",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleCloseRegisterDone}
            style={{
              position: "absolute",
              top: "0.5rem",
              right: "0.5rem",
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              color: "#6b7280",
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h1 className="font-bold text-xl mb-2">Successful!</h1>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            Log in to your account and proceed <br />
            to the commission form.
          </p>
          <button
            onClick={handleCloseRegisterDone}
            style={{
              background: "#b60f2a",
              color: "white",
              textTransform: "uppercase",
              fontWeight: "bold",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (showInvalidModal) {
    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
        onClick={handleCloseRegisterInvalid}
      >
        <div
          style={{
            position: "relative",
            backgroundColor: "white",
            borderRadius: "0.5rem",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
            width: "90%",
            maxWidth: "400px",
            padding: "2rem",
            textAlign: "center",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleCloseRegisterInvalid}
            style={{
              position: "absolute",
              top: "0.5rem",
              right: "0.5rem",
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              color: "#6b7280",
              cursor: "pointer",
            }}
          >
            &times;
          </button>
          <h1 className="font-bold text-xl mb-2">Invalid!</h1>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">
            {error ||
              "Your username or email is already in use. Please try again."}
          </p>
          <button
            onClick={handleCloseRegisterInvalid}
            style={{
              background: "#b60f2a",
              color: "white",
              textTransform: "uppercase",
              fontWeight: "bold",
              padding: "0.5rem 1rem",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
      }}
      onClick={onClose}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: "white",
          borderRadius: "0.5rem",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
          width: "90%",
          maxWidth: "800px",
          padding: "1.5rem",
          display: "flex",
          flexDirection: "row",
          gap: "1rem",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Section */}
        <div
          style={{
            flexShrink: 0,
            width: "40%",
            maxWidth: "300px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img
            src="/images/commform.png"
            alt="Form Avatar"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "500px",
              objectFit: "cover",
              borderRadius: "0.5rem",
            }}
          />
        </div>

        {/* Form Section */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "-0.5rem",
              right: "-0.5rem",
              background: "none",
              border: "none",
              fontSize: "2rem",
              color: "#6b7280",
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            &times;
          </button>

          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "600",
              textAlign: "center",
              marginBottom: "1.5rem",
              color: "#111827",
            }}
          >
            {isRegister ? "Register" : isAdminLogin ? "Admin Log In" : "Log In"}
          </h2>

          {error &&
            !showLoginInvalidModal &&
            !showLoginUserNotFoundModal &&
            !showInvalidModal && (
              <div
                style={{
                  backgroundColor: "#fee2e2",
                  color: "#991b1b",
                  padding: "0.75rem",
                  marginBottom: "1rem",
                  borderRadius: "0.375rem",
                  fontSize: "0.875rem",
                  textAlign: "center",
                  border: "1px solid #fca5a5",
                }}
              >
                {error}
              </div>
            )}

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    color: "#374151",
                    marginBottom: "0.25rem",
                  }}
                >
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter username"
                  style={{
                    width: "100%",
                    padding: "0.5rem 0.75rem",
                    marginBottom: "0.75rem",
                    border: "1px solid #d1d5db",
                    borderRadius: "0.375rem",
                    fontSize: "0.875rem",
                    boxSizing: "border-box",
                  }}
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    color: "#374151",
                    marginBottom: "0.25rem",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  style={{
                    width: "100%",
                    padding: "0.5rem 0.75rem",
                    marginBottom: "0.75rem",
                    border: "1px solid #d1d5db",
                    borderRadius: "0.375rem",
                    fontSize: "0.875rem",
                    boxSizing: "border-box",
                  }}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </>
            )}

            {!isRegister && (
              <>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    color: "#374151",
                    marginBottom: "0.25rem",
                  }}
                >
                  Username or Email
                </label>
                <input
                  type="text"
                  name="login"
                  placeholder="Enter username or email"
                  style={{
                    width: "100%",
                    padding: "0.5rem 0.75rem",
                    marginBottom: "0.75rem",
                    border: "1px solid #d1d5db",
                    borderRadius: "0.375rem",
                    fontSize: "0.875rem",
                    boxSizing: "border-box",
                  }}
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </>
            )}

            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                color: "#374151",
                marginBottom: "0.25rem",
              }}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              style={{
                width: "100%",
                padding: "0.5rem 0.75rem",
                marginBottom: "1rem",
                border: "1px solid #d1d5db",
                borderRadius: "0.375rem",
                fontSize: "0.875rem",
                boxSizing: "border-box",
              }}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              style={{
                width: "100%",
                backgroundColor: "#c5062e",
                color: "white",
                padding: "0.5rem 1rem",
                borderRadius: "0.375rem",
                border: "none",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: "500",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#a50426")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#c5062e")}
            >
              {isRegister ? "Create" : "Log In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Modal;
