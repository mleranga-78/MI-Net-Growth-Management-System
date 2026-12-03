
import { useEffect, useState } from "react";
import { getAllGrowthLevels } from "../services/growthService";
import GrowthLevelForm from "../components/GrowthLevelForm";
import DeleteConfirmation from "../components/DeleteConfirmation";

function GrowthLevels() {
  // Main states
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState("");
  const [editingLevel, setEditingLevel] = useState(null);

  // Delete state
  const [deletingLevel, setDeletingLevel] = useState(null);

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Fetch growth levels
  const fetchGrowthLevels = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getAllGrowthLevels();
      setLevels(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load growth levels.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrowthLevels();
  }, []);

  // Add growth level
  const handleAdd = () => {
    setSuccess("");
    setEditingLevel(null);
    setShowForm(true);
  };

  // Edit growth level
  const handleEdit = (level) => {
    setSuccess("");
    setEditingLevel(level);
    setShowForm(true);
  };

  // Successful form submission
  const handleFormSuccess = () => {
    setSuccess(
      editingLevel
        ? "Growth level updated successfully!"
        : "Growth level created successfully!"
    );

    setShowForm(false);
    setEditingLevel(null);
    fetchGrowthLevels();
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingLevel(null);
  };

  // Open delete confirmation
  const handleDelete = (level) => {
    setSuccess("");
    setDeletingLevel(level);
  };

  // Successful deletion
  const handleDeleteSuccess = () => {
    setDeletingLevel(null);
    setSuccess("Growth level deleted successfully!");
    fetchGrowthLevels();
  };

  // Cancel deletion
  const handleDeleteCancel = () => {
    setDeletingLevel(null);
  };

  // Dashboard summary
  const totalLevels = levels.length;

  const activeLevels = levels.filter(
    (level) => level.status === "Active"
  ).length;

  const inactiveLevels = levels.filter(
    (level) => level.status === "Inactive"
  ).length;

  // Search and Status Filter
  const filteredLevels = levels.filter((level) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      (level.net_id || "").toLowerCase().includes(search) ||
      (level.level || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      level.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Search handler
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Status filter handler
  const handleStatusChange = (e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  };

  // Reset Search and Filter
  const handleClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  // =================================
  // Pagination Logic
  // =================================

  const totalFilteredRecords = filteredLevels.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalFilteredRecords / rowsPerPage)
  );

  // Prevent invalid page after deleting or updating records
  const validCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Calculate record indexes
  const startIndex =
    (validCurrentPage - 1) * rowsPerPage;

  const endIndex = startIndex + rowsPerPage;

  // Records displayed on the current page
  const paginatedLevels = filteredLevels.slice(
    startIndex,
    endIndex
  );

  // Displayed record range
  const firstRecord =
    totalFilteredRecords === 0
      ? 0
      : startIndex + 1;

  const lastRecord = Math.min(
    endIndex,
    totalFilteredRecords
  );

  // Change rows per page
  const handleRowsPerPageChange = (e) => {
    setRowsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  // Previous page
  const handlePreviousPage = () => {
    setCurrentPage(
      Math.max(1, validCurrentPage - 1)
    );
  };

  // Next page
  const handleNextPage = () => {
    setCurrentPage(
      Math.min(totalPages, validCurrentPage + 1)
    );
  };

  // Select page number
  const handlePageChange = (pageNumber) => {
    if (
      pageNumber >= 1 &&
      pageNumber <= totalPages
    ) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <div>
      {/* Page Header */}

      <div className="page-header">
        <div>
          <h1>MI Net Growth Levels</h1>

          <p className="page-subtitle">
            Manage growth levels and incentive percentages
          </p>
        </div>

        <button
          className="add-button"
          onClick={handleAdd}
        >
          + Add New Growth Level
        </button>
      </div>

      {/* Success Message */}

      {success && (
        <div className="success-message" role="status">
          {success}
        </div>
      )}

      {/* Error Message */}

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {/* Summary Cards */}

      <div className="summary-cards">
        <div className="summary-card total-card">
          <h3>Total Levels</h3>
          <h2>{totalLevels}</h2>
          <p>All growth levels</p>
        </div>

        <div className="summary-card active-card">
          <h3>Active Levels</h3>
          <h2>{activeLevels}</h2>
          <p>Currently active</p>
        </div>

        <div className="summary-card inactive-card">
          <h3>Inactive Levels</h3>
          <h2>{inactiveLevels}</h2>
          <p>Currently inactive</p>
        </div>
      </div>

      {/* Search and Filter Section */}

      <div className="filter-container">
        <div className="search-group">
          <label htmlFor="searchInput">
            Search Growth Levels
          </label>

          <input
            id="searchInput"
            type="search"
            className="search-input"
            placeholder="Search by NET ID or Level Name..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="statusFilter">
            Filter by Status
          </label>

          <select
            id="statusFilter"
            className="filter-select"
            value={statusFilter}
            onChange={handleStatusChange}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <button
          className="clear-filter-button"
          onClick={handleClearFilters}
          disabled={
            searchTerm === "" && statusFilter === "All"
          }
        >
          Clear Filters
        </button>
      </div>

      {/* Record Count and Rows Per Page */}

      {!loading && !error && (
        <div className="table-toolbar">
          <div className="results-info" role="status">
            Showing {totalFilteredRecords} of {totalLevels} records
          </div>

          <div className="rows-per-page">
            <label htmlFor="rowsPerPage">
              Rows per page:
            </label>

            <select
              id="rowsPerPage"
              value={rowsPerPage}
              onChange={handleRowsPerPageChange}
            >
              <option value={2}>2</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>
        </div>
      )}

      {/* Growth Levels Table */}

      {loading ? (
        <p className="loading-message">
          Loading growth levels...
        </p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>NET ID</th>
                <th>Level</th>
                <th>Lower Range</th>
                <th>Upper Range</th>
                <th>Percentage</th>
                <th>Status</th>
                <th>Attachment</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedLevels.map((level) => (
                <tr key={level.id}>
                  <td>{level.net_id}</td>
                  <td>{level.level}</td>
                  <td>{level.lower_range}</td>
                  <td>{level.upper_range}</td>
                  <td>{level.percentage}%</td>

                  <td>
                    <span
                      className={`status-badge ${
                        level.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }`}
                    >
                      {level.status}
                    </span>
                  </td>

                  <td>
                    {level.attachment ? (
                      <a
                        href={level.attachment}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View File
                      </a>
                    ) : (
                      "No File"
                    )}
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(level)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(level)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {/* Empty Table Message */}

              {!error && filteredLevels.length === 0 && (
                <tr>
                  <td colSpan={8} className="empty-message">
                    {totalLevels === 0
                      ? "No growth levels found."
                      : "No matching growth levels found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Section */}

      {!loading && !error && totalFilteredRecords > 0 && (
        <div className="pagination-container">
          <div className="pagination-info">
            Showing {firstRecord}–{lastRecord} of{" "}
            {totalFilteredRecords} records
          </div>

          <nav
            className="pagination-buttons"
            aria-label="Growth levels pagination"
          >
            {/* Previous Button */}

            <button
              className="pagination-button"
              onClick={handlePreviousPage}
              disabled={validCurrentPage === 1}
            >
              &laquo; Previous
            </button>

            {/* Page Number Buttons */}

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((pageNumber) => (
              <button
                key={pageNumber}
                className={`pagination-button ${
                  validCurrentPage === pageNumber
                    ? "active-page"
                    : ""
                }`}
                onClick={() => handlePageChange(pageNumber)}
                aria-current={
                  validCurrentPage === pageNumber
                    ? "page"
                    : undefined
                }
                aria-label={`Page ${pageNumber}`}
              >
                {pageNumber}
              </button>
            ))}

            {/* Next Button */}

            <button
              className="pagination-button"
              onClick={handleNextPage}
              disabled={validCurrentPage === totalPages}
            >
              Next &raquo;
            </button>
          </nav>
        </div>
      )}

      {/* Add and Edit Modal */}

      {showForm && (
        <GrowthLevelForm
          key={editingLevel?.id ?? "new"}
          editingLevel={editingLevel}
          onSuccess={handleFormSuccess}
          onCancel={handleCancel}
        />
      )}

      {/* Delete Confirmation Modal */}

      {deletingLevel && (
        <DeleteConfirmation
          level={deletingLevel}
          onSuccess={handleDeleteSuccess}
          onCancel={handleDeleteCancel}
        />
      )}
    </div>
  );
}

export default GrowthLevels;
