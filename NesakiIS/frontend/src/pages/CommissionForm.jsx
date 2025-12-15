import { useCallback, useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import "./CommissionForm.css";

const CommissionForm = () => {
  const { user } = useAuth();
  const [serviceCategories, setServiceCategories] = useState([]);

  const [formData, setFormData] = useState({
    username: user ? user.username : "",
    email: user ? user.email : "",
    subject: "",
    category: "",
    description: "",
    reference_url: "",
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        username: user.username,
        email: user.email,
      }));
    }
  }, [user]);

  const [prices, setPrices] = useState({ usd: 0, php: 0, currency: "USD" });

  const [modalState, setModalState] = useState({
    payment: false,
    success: false,
    slotsFull: false,
    error: false,
    errorMessage: "",
  });

  const fetchServiceCategories = useCallback(async () => {
    try {
      const res = await api.get("/services");
      const categories = res.data.map((s) => s.serviceName);
      setServiceCategories(categories);
    } catch (error) {
      console.error("Failed to fetch service categories:", error);
      setServiceCategories([
        "Headshot",
        "Half Body",
        "Full Body",
        "Chibi",
        "Pixel Art",
        "Pets",
        "Assets",
      ]);
    }
  }, []);

  useEffect(() => {
    fetchServiceCategories();
  }, [fetchServiceCategories]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePriceFetch = async (e) => {
    e.preventDefault();

    if (!user) {
      setModalState({
        ...modalState,
        payment: false,
        error: true,
        errorMessage:
          "You must be logged in to submit a commission request. Please log in using the user icon.",
        success: false,
      });
      return;
    }

    if (!formData.category) {
      setModalState({
        ...modalState,
        error: true,
        errorMessage: "Please select a category.",
      });
      return;
    }

    try {
      const res = await api.post("/services/price", {
        serviceName: formData.category,
      });

      setPrices({
        usd: res.data.priceUSD,
        php: res.data.pricePHP,
        currency: "USD",
      });
      setModalState({ ...modalState, payment: true, error: false });
    } catch (error) {
      setModalState({
        ...modalState,
        error: true,
        errorMessage:
          "Failed to fetch price. The service might not exist in the database yet.",
      });
    }
  };

  const handleCommissionSubmission = async () => {
    const nextState = { ...modalState, payment: false };

    const payload = {
      client: formData.username,
      subject: formData.subject,
      service: formData.category,
      description: formData.description,
      reference_url: formData.reference_url,
      basePriceUSD: prices.usd,
      basePricePHP: prices.php,
    };

    try {
      const res = await api.post("/waitlist", payload);

      if (res.data.status === "full") {
        setModalState({ ...nextState, slotsFull: true, error: false });
        return;
      }

      if (res.data.status === "success") {
        setModalState({ ...nextState, success: true, error: false });
      } else {
        setModalState({
          ...nextState,
          error: true,
          errorMessage: "Submission failed: " + res.data.message,
          success: false,
        });
      }
    } catch (error) {
      console.error(error);

      let errorMessage = "Network error. Please try again later.";
      if (
        error.response &&
        (error.response.status === 401 || error.response.status === 403)
      ) {
        errorMessage =
          "Session expired or unauthorized. Please log out and log in again to continue.";
      }

      setModalState({
        ...nextState,
        error: true,
        errorMessage: errorMessage,
        success: false,
      });
    }
  };

  const handleCurrencyChange = (e) => {
    setPrices({ ...prices, currency: e.target.value });
  };

  const displayPrice =
    prices.currency === "USD" ? prices.usd.toFixed(2) : prices.php.toFixed(2);

  const closeErrorModal = () => {
    setModalState({ ...modalState, error: false, errorMessage: "" });
  };

  return (
    <div className="commission-page">
      <main className="main-content">
        <section className="image-section">
          <img
            alt="Character Art"
            className="commission-image"
            src="/images/commform.png"
          />
        </section>
        <form
          id="commissionForm"
          className="commission-form"
          onSubmit={handlePriceFetch}
        >
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Name *
            </label>
            <input
              className="form-input"
              id="name"
              placeholder="Your Name"
              name="username"
              required
              type="text"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Contact details *
            </label>
            <input
              className="form-input"
              placeholder="Insert your email or preferred contact method"
              id="email"
              name="email"
              required
              type="text"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="subject">
              Subject
            </label>
            <input
              className="form-input"
              placeholder="Insert subject"
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reference_url">
              Reference URL
            </label>
            <input
              className="form-input"
              placeholder="Add link"
              id="reference_url"
              name="reference_url"
              type="text"
              value={formData.reference_url}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <p className="form-label type-label">Type of Art *</p>
            <div className="radio-grid-container">
              {/* CRITICAL FIX: MAP OVER DYNAMICALLY FETCHED CATEGORIES */}
              {serviceCategories.map((cat) => (
                <label key={cat} className="radio-label">
                  <input
                    type="radio"
                    name="category"
                    value={cat}
                    className="radio-input"
                    checked={formData.category === cat}
                    onChange={handleChange}
                  />
                  {cat}
                </label>
              ))}
              {serviceCategories.length === 0 && <p>Loading services...</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="commission-info">
              Commission Info *
            </label>
            <textarea
              className="form-textarea"
              placeholder="Please include as many details upfront as possible."
              id="commission-info"
              name="description"
              required
              rows="3"
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-submit-container">
            <button id="formSubmit" className="submit-button" type="submit">
              Submit Request
            </button>
          </div>
        </form>
      </main>

      {/* --- Bottom Disclaimer Text --- */}
      <div className="bottom-text-container">
        <p className="disclaimer-text">
          By submitting this form, you acknowledge and agree to{" "}
          <strong>Nesaki's Terms of Service</strong>. Please note that
          submitting a request does not guarantee acceptance.
        </p>
      </div>

      {/* --- Modals --- */}

      {/* Payment/Invoice Modal */}
      {modalState.payment && (
        <div className="modal-overlay">
          <div className="payment-modal">
            <button
              onClick={() => setModalState({ ...modalState, payment: false })}
              className="modal-close-button"
            >
              &times;
            </button>
            <h2 className="modal-title">Thank you for requesting!</h2>

            <div className="price-display-container">
              <label htmlFor="base-price" className="price-label">
                Base Price (Fixed):
              </label>
              <div className="price-input-wrapper">
                <input
                  id="base-price"
                  type="text"
                  value={displayPrice}
                  className="price-input"
                  readOnly
                />
                <select
                  id="currency"
                  value={prices.currency}
                  onChange={handleCurrencyChange}
                  className="currency-select"
                >
                  <option value="USD">USD</option>
                  <option value="PHP">PHP</option>
                </select>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                onClick={handleCommissionSubmission}
                className="btn-submit-request-full"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {modalState.success && (
        <div className="modal-overlay">
          <div className="success-modal">
            <h2 className="modal-title-success">All set!</h2>
            <p className="modal-message">
              An email confirmation will be sent soon including the invoice.
            </p>
            <button
              onClick={() => setModalState({ ...modalState, success: false })}
              className="btn-done"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Slots Full Modal */}
      {modalState.slotsFull && (
        <div className="modal-overlay-dark">
          <div className="slots-full-modal">
            <h2 className="modal-title-error">Sorry!</h2>
            <p className="modal-message-error">
              Slots are full for this category. Please try again later.
            </p>
            <button
              onClick={() => setModalState({ ...modalState, slotsFull: false })}
              className="btn-error-close"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Generic Error / Alert Modal */}
      {modalState.error && (
        <div className="modal-overlay-dark">
          <div className="slots-full-modal">
            <h2 className="modal-title-error">Notice</h2>
            <p className="modal-message-error">{modalState.errorMessage}</p>
            <button onClick={closeErrorModal} className="btn-error-close">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommissionForm;
