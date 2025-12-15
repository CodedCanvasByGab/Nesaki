import { createPortal } from "react-dom";

const ConfirmationModal = ({ isOpen, onClose, title, message }) => {
  if (!isOpen) return null;

  return createPortal(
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
      onClick={onClose}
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
          onClick={onClose}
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
        <h1 className="font-bold text-xl mb-2">{title}</h1>
        <p className="text-gray-500 mb-6 text-sm leading-relaxed">{message}</p>
        <button
          onClick={onClose}
          style={{
            background: "#c5062e",
            color: "white",
            textTransform: "uppercase",
            fontWeight: "bold",
            padding: "0.5rem 1rem",
            borderRadius: "0.375rem",
            fontSize: "0.875rem",
          }}
        >
          OK
        </button>
      </div>
    </div>,
    document.body
  );
};

export default ConfirmationModal;
