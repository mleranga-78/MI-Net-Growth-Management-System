import { useState } from "react";
import {
  createGrowthLevel,
  partialUpdateGrowthLevel,
} from "../services/growthService";

function GrowthLevelForm({
  onSuccess,
  onCancel,
  editingLevel = null,
}) {
  const isEdit = Boolean(editingLevel);

  const [formData, setFormData] = useState({
    level: editingLevel?.level ?? "",
    lower_range: editingLevel?.lower_range ?? "",
    upper_range: editingLevel?.upper_range ?? "",
    percentage: editingLevel?.percentage ?? "",
    created_user: editingLevel?.created_user ?? "Admin",
    updated_user: "Admin",
    status: editingLevel?.status ?? "Active",
    comments: editingLevel?.comments ?? "",
  });

  const [attachment, setAttachment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const handleChange = (e) => {
  const { name, value } = e.target;

  setError("");

  setFormData((previous) => ({
    ...previous,
    [name]: value,
  }));
};
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      Number(formData.upper_range) <=
      Number(formData.lower_range)
    ) {
      setError(
        "Upper range must be greater than lower range."
      );
      return;
    }

    if (
      Number(formData.percentage) < 0 ||
      Number(formData.percentage) > 100
    ) {
      setError(
        "Percentage must be between 0 and 100."
      );
      return;
    }

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (isEdit && key === "created_user") return;

      if (!isEdit && key === "updated_user") return;

      data.append(key, value);
    });

    if (attachment) {
      data.append("attachment", attachment);
    }

    setLoading(true);

    try {
      if (isEdit) {
        await partialUpdateGrowthLevel(
          editingLevel.id,
          data
        );
      } else {
        await createGrowthLevel(data);
      }
    } catch (err) {
      const responseData = err.response?.data;

      if (responseData && typeof responseData === "object") {
        setError(
          Object.values(responseData).flat().join(" ")
        );
      } else {
        setError(
          isEdit
            ? "Failed to update growth level."
            : "Failed to create growth level."
        );
      }

      return;
    } finally {
      setLoading(false);
    }

    onSuccess();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>
            {isEdit
              ? "Edit Growth Level"
              : "Add New Growth Level"}
          </h2>

          <button
            type="button"
            className="close-button"
            onClick={onCancel}
            disabled={loading}
          >
            ×
          </button>
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isEdit && (
            <div className="form-group">
              <label>NET ID</label>

              <input
                type="text"
                value={editingLevel.net_id}
                readOnly
              />
            </div>
          )}

          <div className="form-group">
            <label>Level Name *</label>

            <input
              type="text"
              name="level"
              value={formData.level}
              onChange={handleChange}
              placeholder="Enter level name"
              maxLength={100}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Lower Range *</label>

              <input
                type="number"
                name="lower_range"
                value={formData.lower_range}
                onChange={handleChange}
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Upper Range *</label>

              <input
                type="number"
                name="upper_range"
                value={formData.upper_range}
                onChange={handleChange}
                step="0.01"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Percentage (%) *</label>

              <input
                type="number"
                name="percentage"
                value={formData.percentage}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Status *</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>
              {isEdit ? "Updated User *" : "Created User *"}
            </label>

            <input
              type="text"
              name={isEdit ? "updated_user" : "created_user"}
              value={
                isEdit
                  ? formData.updated_user
                  : formData.created_user
              }
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label>Attachment (Optional)</label>

            {isEdit && editingLevel.attachment && (
              <p>
                Current Attachment:{" "}
                <a
                  href={editingLevel.attachment}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View File
                </a>
              </p>
            )}

            <input
              type="file"
              onChange={(e) =>
                setAttachment(e.target.files[0] || null)
              }
            />

            {isEdit && (
              <small>
                Leave empty to keep the existing attachment.
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Comments (Optional)</label>

            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Enter comments..."
              maxLength={500}
              rows="3"
            />
          </div>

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
              type="submit"
              className="save-button"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : isEdit
                ? "Update Growth Level"
                : "Save Growth Level"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GrowthLevelForm;