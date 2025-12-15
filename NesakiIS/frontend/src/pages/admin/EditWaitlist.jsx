import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../api";
import "./EditWaitlist.css";
const EditModal = ({ item, isOpen, onClose, onUpdateQueue }) => {
  const [status, setStatus] = useState(item?.status.toUpperCase() || "PENDING");

  useEffect(() => {
    if (item) setStatus(item.status.toUpperCase());
  }, [item]);

  const updateItem = async () => {
    try {
      const res = await api.put(`/waitlist/${item.id}`, { status });
      if (res.data.success) {
        onUpdateQueue(item.id, status.toLowerCase());
        onClose();
      } else {
        alert("Update failed: " + res.data.message);
      }
    } catch (error) {
      alert("An error occurred while updating.");
    }
  };

  if (!isOpen || !item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="edit-modal-content-inner">
          <button onClick={onClose} className="edit-modal-close-btn">
            &times;
          </button>
          <h2 className="edit-modal-header">Commission Info</h2>

          {/* Client Info */}
          <div className="client-info-box">
            <div className="client-info-item">
              <p>
                <strong>Client:</strong> <span>{item.client}</span>
              </p>
            </div>
            <div className="client-info-item">
              <p>
                <strong>Email:</strong> <span>{item.email}</span>
              </p>
            </div>
            <div className="client-info-item">
              <p>
                <strong>Service Type:</strong> <span>{item.service}</span>
              </p>
            </div>
            <div className="client-info-item">
              <p>
                <strong>Description:</strong>
              </p>
              <p className="client-info-description">{item.description}</p>
            </div>
            <div className="client-info-item">
              <p>
                <strong>Reference:</strong>{" "}
                <a
                  href={item.reference_url}
                  target="_blank"
                  className="reference-link"
                >
                  View Reference
                </a>
              </p>
            </div>
            <div className="client-info-item">
              <p>
                <strong>Submitted on:</strong> <span>{item.created_at}</span>
              </p>
            </div>
          </div>

          {/* Status Update */}
          <label htmlFor="edit-status" className="status-label">
            Status
          </label>
          <select
            id="edit-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="status-select"
          >
            {["PENDING", "READY", "WORK IN PROGRESS", "COMPLETED"].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <div className="edit-modal-actions">
            <button
              onClick={onClose}
              className="modal-button modal-button-cancel"
            >
              Cancel
            </button>
            <button
              onClick={updateItem}
              className="modal-button modal-button-update"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const EditWaitlist = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [editedItem, setEditedItem] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const statusOptions = [
    "All",
    "PENDING",
    "READY",
    "WORK IN PROGRESS",
    "COMPLETED",
  ];

  const fetchWaitlist = useCallback(async () => {
    try {
      const res = await api.get("/waitlist");
      setQueue(res.data);
    } catch (error) {
      console.error("Failed to load queue:", error);
      alert("Failed to load queue data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWaitlist();
  }, [fetchWaitlist]);

  const updateQueueItem = (id, newStatus) => {
    const newQueue = queue.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          status: newStatus,
          last_updated: new Date().toISOString().slice(0, 10),
        };
      }
      return item;
    });
    setQueue(newQueue);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 1500);
  };

  const deleteItem = async (id) => {
    setShowDeleteConfirm(false);
    try {
      const res = await api.delete(`/waitlist/${id}`);
      if (res.data.success) {
        setQueue((prev) => prev.filter((item) => item.id !== id));
        setShowSuccessModal(true);
        setTimeout(() => setShowSuccessModal(false), 1500);
      } else {
        alert("Delete failed: " + res.data.error);
      }
    } catch (error) {
      alert("A network error occurred while deleting.");
    }
  };

  const openEditModal = (item) => setEditedItem(item);
  const closeEditModal = () => setEditedItem(null);

  const confirmDeleteModal = (item) => {
    setItemToDelete(item);
    setShowDeleteConfirm(true);
  };

  const filteredQueue = useMemo(() => {
    if (selectedStatus === "All") {
      return queue;
    }
    return queue.filter((item) => item.status.toUpperCase() === selectedStatus);
  }, [queue, selectedStatus]);

  const capitalize = (str) => {
    if (!str) return "";
    return str.replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "status-pending";
      case "ready":
        return "status-ready";
      case "work in progress":
        return "status-work-in-progress";
      case "completed":
        return "status-completed";
      default:
        return "bg-gray-300 text-black";
    }
  };

  if (loading)
    return <div className="loading-text">Loading Admin Queue...</div>;

  return (
    <div className="waitlist-admin-box">
      <h1 className="waitlist-header">Nesaki’s Work Queue - Admin</h1>
      <p className="waitlist-subheader">Keep track of your progress!</p>

      {/* Filter Buttons */}
      <div className="filter-controls">
        <span className="filter-label">Filter by Status:</span>
        {statusOptions.map((status) => (
          <button
            key={status}
            className={`filter-button ${
              selectedStatus === status ? "active" : ""
            }`}
            onClick={() => setSelectedStatus(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Queue Cards */}
      <div className="queue-grid">
        {filteredQueue.map((item) => (
          <div key={item.id} className="queue-card">
            {item.status === "completed" && (
              <button
                onClick={() => confirmDeleteModal(item)}
                className="delete-button"
              >
                <i className="fas fa-trash-alt"></i>
              </button>
            )}
            <p className="queue-card-client-name">{capitalize(item.client)}</p>
            <p className="queue-card-service-type">{item.service}</p>
            <p className="queue-card-last-updated">
              Updated: {item.last_updated}
            </p>
            <span
              className={`queue-card-status ${getStatusClass(item.status)}`}
            >
              {item.status.toUpperCase()}
            </span>
            <button
              onClick={() => openEditModal(item)}
              className="queue-card-edit-link"
            >
              EDIT
            </button>
          </div>
        ))}
      </div>

      <EditModal
        item={editedItem}
        isOpen={!!editedItem}
        onClose={closeEditModal}
        onUpdateQueue={updateQueueItem}
      />

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div
            className="modal-content confirmation-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="confirmation-modal-header">
              Your changes have been saved successfully!
            </p>
            <div className="confirmation-modal-actions">
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="modal-button confirm-button-close"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && itemToDelete && (
        <div
          className="modal-overlay"
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            className="modal-content delete-confirm-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="edit-modal-close-btn"
            >
              &times;
            </button>
            <h3 className="confirmation-modal-header">Confirm Deletion</h3>
            <p className="confirmation-modal-text">
              Are you sure you want to delete the waitlist item for{" "}
              <strong className="text-[#c5062e]">
                {capitalize(itemToDelete.client)}
              </strong>
              ? This action cannot be undone.
            </p>
            <div className="confirmation-modal-actions">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="modal-button confirm-button-cancel"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => deleteItem(itemToDelete.id)}
                className="modal-button confirm-button-delete"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditWaitlist;
