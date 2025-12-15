import { memo, useCallback, useEffect, useState } from "react";
import api from "../../api";
import "./EditServices.css";

const PHP_PER_USD = 55.0;
const SuccessModal = ({ isOpen, message, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div
        className="modal-content confirmation-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="confirmation-modal-header">{message}</p>
        <div className="confirmation-modal-actions">
          {/* Note: Auto-closing after 1.5s removes the need for this button to be clicked,
              but we keep it for accessibility or if the timeout is removed. */}
          <button
            type="button"
            onClick={onClose}
            className="modal-button confirm-button-close"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};

const ServiceCard = memo(({ service, onUpdate, onSuccess }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [priceUSD, setPriceUSD] = useState(service.priceUSD);
  const [pricePHP, setPricePHP] = useState(service.pricePHP);

  useEffect(() => {
    setPriceUSD(String(service.priceUSD));
    setPricePHP(String(service.pricePHP));
  }, [service.priceUSD, service.pricePHP]);

  const handleUSDChange = (e) => {
    const newUSD = e.target.value;
    setPriceUSD(newUSD);

    const floatUSD = parseFloat(newUSD);
    if (!isNaN(floatUSD)) {
      const newPHP = (floatUSD * PHP_PER_USD).toFixed(0);
      setPricePHP(newPHP);
    }
  };

  const handlePHPChange = (e) => {
    const newPHP = e.target.value;
    setPricePHP(newPHP);

    const floatPHP = parseFloat(newPHP);
    if (!isNaN(floatPHP) && floatPHP !== 0) {
      const newUSD = (floatPHP / PHP_PER_USD).toFixed(2);
      setPriceUSD(newUSD);
    }
  };

  const handleUpdate = async () => {
    const finalPriceUSD = parseFloat(priceUSD) || 0;
    const finalPricePHP = parseFloat(pricePHP) || 0;

    if (isNaN(finalPriceUSD) || isNaN(finalPricePHP)) {
      alert("Please enter valid numbers for prices.");
      return;
    }

    try {
      const res = await api.put(`/services/${service._id}`, {
        price_usd: finalPriceUSD,
        price_php: finalPricePHP,
      });

      if (res.data.success) {
        onUpdate(service._id, {
          priceUSD: finalPriceUSD,
          pricePHP: finalPricePHP,
        });
        onSuccess("Price updated successfully!");
        setIsEditing(false);
      } else {
        alert("Update failed: " + res.data.message);
      }
    } catch (error) {
      console.error("Error updating service price:", error);
      alert("Error updating service price.");
    }
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <div className="service-card edit-mode-card">
        <div
          className="service-name"
          style={{ fontSize: "1rem", marginBottom: "1rem" }}
        >
          EDITING {service.serviceName.toUpperCase()}
        </div>

        <div className="price-input-group-inline">
          <div className="price-input-row-inline">
            <label className="price-label-inline">PRICE ($):</label>
            <input
              type="number"
              value={priceUSD}
              onChange={handleUSDChange}
              className="price-input-inline"
              style={{ width: "70px" }}
            />
          </div>
          <div className="price-input-row-inline">
            <label className="price-label-inline">PRICE (₱):</label>
            <input
              type="number"
              value={pricePHP}
              onChange={handlePHPChange}
              className="price-input-inline"
              style={{ width: "70px" }}
            />
          </div>
        </div>

        <div className="modal-actions-inline">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="modal-button modal-button-back"
            style={{ width: "45%" }}
          >
            BACK
          </button>
          <button
            type="button"
            onClick={handleUpdate}
            className="modal-button modal-button-update"
            style={{ width: "45%" }}
          >
            UPDATE
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="service-card">
      <div className="service-name">{service.serviceName.toUpperCase()}</div>
      <div className="service-price">
        Price: ${parseFloat(service.priceUSD).toFixed(2)} |{" "}
        {parseFloat(service.pricePHP).toFixed(0)} PHP
      </div>
      <div onClick={handleEditClick} className="service-edit-link">
        EDIT
      </div>

      {/* MODAL REMOVED: No more external modal needed */}
    </div>
  );
});

const EditServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [standardSlots, setStandardSlots] = useState(0);
  const [othersSlots, setOthersSlots] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const handleSuccess = (message) => {
    setSuccessMessage(message);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 1500);
  };

  const fetchServices = useCallback(async () => {
    try {
      const res = await api.get("/services");
      const data = res.data;
      setServices(data);

      const standardGroup = data.find((s) => s.group === "standard");
      const othersGroup = data.find((s) => s.group === "others");

      setStandardSlots(standardGroup ? standardGroup.slots : 0);
      setOthersSlots(othersGroup ? othersGroup.slots : 0);
    } catch (error) {
      alert("Failed to fetch services data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const updateServiceUI = useCallback((id, newPrices) => {
    setServices((prev) =>
      prev.map((s) =>
        s._id === id
          ? { ...s, priceUSD: newPrices.priceUSD, pricePHP: newPrices.pricePHP }
          : s
      )
    );
  }, []);

  const adjustSlots = async (group, delta) => {
    const currentSlots = group === "standard" ? standardSlots : othersSlots;
    const newSlotCount = currentSlots + delta;

    if (newSlotCount < 0) return;

    try {
      const res = await api.put(`/services/slots/${group}`, {
        slots: newSlotCount,
      });

      if (res.data.success) {
        group === "standard"
          ? setStandardSlots(newSlotCount)
          : setOthersSlots(newSlotCount);
        handleSuccess("Slot count updated successfully!");
      } else {
        alert("Failed to update slots.");
      }
    } catch (error) {
      console.error("Error updating slots:", error);
      alert("Error updating slots.");
    }
  };

  if (loading)
    return <div className="loading-text">Loading Admin Panel...</div>;

  const standardServices = services.filter((s) => s.group === "standard");
  const otherServices = services.filter((s) => s.group === "others");

  return (
    <div className="admin-panel-container">
      {/* Standard Anime Style */}
      <div className="service-group-box">
        <div className="group-header">STANDARD ANIME STYLE</div>
        <div className="slot-adjuster-controls">
          <button
            onClick={() => adjustSlots("standard", -1)}
            className="slot-button"
          >
            -
          </button>
          <div className="slot-display">{standardSlots} slots left</div>
          <button
            onClick={() => adjustSlots("standard", 1)}
            className="slot-button"
          >
            +
          </button>
        </div>
        <div className="service-cards-container-standard">
          {standardServices.map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
              onUpdate={updateServiceUI}
              onSuccess={handleSuccess}
            />
          ))}
        </div>
      </div>

      {/* Others */}
      <div className="service-group-box">
        <div className="group-header">OTHERS</div>
        <div className="slot-adjuster-controls">
          <button
            onClick={() => adjustSlots("others", -1)}
            className="slot-button"
          >
            -
          </button>
          <div className="slot-display">{othersSlots} slots left</div>
          <button
            onClick={() => adjustSlots("others", 1)}
            className="slot-button"
          >
            +
          </button>
        </div>
        <div className="service-cards-container-others">
          {otherServices.map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
              onUpdate={updateServiceUI}
              onSuccess={handleSuccess}
            />
          ))}
        </div>
      </div>

      {/* NEW: Success Modal Render */}
      <SuccessModal
        isOpen={showSuccessModal}
        message={successMessage}
        onClose={() => setShowSuccessModal(false)}
      />
    </div>
  );
};

export default EditServices;
