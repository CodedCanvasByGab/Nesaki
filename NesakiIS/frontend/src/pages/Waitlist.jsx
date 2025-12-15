import React, { useState, useEffect, useMemo, useCallback } from "react";
import api from "../api";
import "./Waitlist.css";

const WaitlistPage = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("All");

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
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWaitlist();
  }, [fetchWaitlist]);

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
        return "status-wip";
      case "completed":
        return "status-completed";
      default:
        return "status-default";
    }
  };

  if (loading) return <div className="loading-text">Loading Work Queue...</div>;

  return (
    <div className="waitlist-page">
      <div className="waitlist-container">
        <h1 className="queue-header-title">Nesaki’s Work Queue</h1>
        <p className="queue-header-subtitle">
          Thanks for considering me on your commission! Just a quick note—I may
          not follow the exact queue order.
        </p>

        <div className="filter-buttons-container">
          <span className="filter-label">Filter by Status:</span>
          {statusOptions.map((status) => (
            <button
              key={status}
              className={`filter-button ${
                selectedStatus === status ? "filter-button-active" : ""
              }`}
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="queue-cards-grid">
          {filteredQueue.map((item) => (
            <div key={item.id} className="queue-card">
              <p className="card-client-name">{capitalize(item.client)}</p>
              <p className="card-service-type">{item.service}</p>
              <p className="card-last-updated">Updated: {item.last_updated}</p>
              <span
                className={`card-status-tag ${getStatusClass(item.status)}`}
              >
                {item.status.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WaitlistPage;
