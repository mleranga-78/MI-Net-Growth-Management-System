
import { useState } from "react";
import { deleteGrowthLevel } from "../services/growthService";

function DeleteConfirmation({ level, onSuccess, onCancel }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    setError("");

    try {
      await deleteGrowthLevel(level.id);
    } catch (err) {
      console.error(err);
      setError("Failed to delete growth level.");
      return;
    } finally {
      setLoading(false);
    }

    onSuccess();
  };

  return (
    <div className="modal-overlay">
      <div className="delete-modal">

        <div className="delete-icon">
          !
        </div>

        <h2>Delete Growth Level?</h2>

        <p>
          Are you sure you want to delete this growth level?
        </p>

        <div className="delete-record">
          <strong>{level.net_id}</strong>
          <span>{level.level}</span>
        </div>

        <p className="delete-warning">
          This action cannot be undone.
        </p>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <div className="form-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete-button"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete Growth Level"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default DeleteConfirmation;
