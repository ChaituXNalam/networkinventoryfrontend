import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const InventoryDashboard = () => {
  const navigate = useNavigate();

  // State to toggle which form is visible
  const [activeTab, setActiveTab] = useState("menu"); // 'menu', 'add', 'update'

  // State for Adding an Asset (Matches your "ONT" journey image)
  const [newAsset, setNewAsset] = useState({
    name: "",
    type: "ONT", // Default as per your requirement
    serialNumber: "",
    model: "",
    status: "Available",
    location: "Central Store",
  });

  // State for Updating Status (Matches your PUT endpoint)
  const [updateData, setUpdateData] = useState({
    id: "",
    status: "Retired",
  });

  const [message, setMessage] = useState({ text: "", type: "" });

  // --- HANDLERS ---

  // 1. Handle Add Asset (POST /api/assets)
  const handleAddAsset = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/assets", newAsset);
      setMessage({ text: "✅ Asset Added Successfully!", type: "success" });
      setNewAsset({
        name: "",
        type: "ONT",
        serialNumber: "",
        model: "",
        status: "Available",
        location: "",
      }); // Reset
    } catch (err) {
      console.error(err);
      setMessage({
        text: "❌ Failed to add asset. Check console.",
        type: "danger",
      });
    }
  };

  // 2. Handle Update Status (PUT /api/assets/{id}/status)
  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    try {
      // Check the endpoint in your asset-controller screenshot
      await api.put(`/api/assets/${updateData.id}/status`, null, {
        params: { status: updateData.status },
      });
      setMessage({
        text: `✅ Asset ${updateData.id} marked as ${updateData.status}`,
        type: "success",
      });
    } catch (err) {
      console.error(err);
      setMessage({
        text: "❌ Failed to update status. ID might not exist.",
        type: "danger",
      });
    }
  };

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="card border-success shadow mb-4">
        <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
          <h3 className="mb-0">🟢 Inventory Manager Workspace</h3>
          <button
            onClick={() => setActiveTab("menu")}
            className="btn btn-sm btn-light"
          >
            Main Menu
          </button>
        </div>

        {/* Notification Area */}
        {message.text && (
          <div className={`alert alert-${message.type} m-3`} role="alert">
            {message.text}
          </div>
        )}

        <div className="card-body">
          {/* --- VIEW 1: MAIN MENU --- */}
          {activeTab === "menu" && (
            <div className="row g-4">
              {/* Card 1: View Stock */}
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="display-4 mb-3">📦</div>
                    <h5>View Stock</h5>
                    <p className="text-muted">
                      Check Headends, Switches, and FDH.
                    </p>
                    <button
                      onClick={() => navigate("/inventory")}
                      className="btn btn-outline-success w-100"
                    >
                      Open Inventory List
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 2: Add Asset */}
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="display-4 mb-3">➕</div>
                    <h5>Add New Asset</h5>
                    <p className="text-muted">
                      Register ONTs, Cables, or Switches.
                    </p>
                    <button
                      onClick={() => setActiveTab("add")}
                      className="btn btn-outline-dark w-100"
                    >
                      Open Add Form
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 3: Update Status */}
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="display-4 mb-3">🛠️</div>
                    <h5>Update Status</h5>
                    <p className="text-muted">
                      Mark devices as Retired or Faulty.
                    </p>
                    <button
                      onClick={() => setActiveTab("update")}
                      className="btn btn-outline-warning w-100"
                    >
                      Update Status
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* --- VIEW 2: ADD ASSET FORM (Matches your Image Journey) --- */}
          {activeTab === "add" && (
            <div className="animate-fade-in">
              <h5 className="mb-3 border-bottom pb-2">
                Register New Asset (ONT/Equipment)
              </h5>
              <form onSubmit={handleAddAsset}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label>Asset Name</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={newAsset.name}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, name: e.target.value })
                      }
                      placeholder="e.g. Home Gateway"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Type</label>
                    <select
                      className="form-select"
                      value={newAsset.type}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, type: e.target.value })
                      }
                    >
                      <option value="ONT">ONT</option>
                      <option value="CABLE">Cable</option>
                      <option value="ROUTER">Router</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Serial Number</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={newAsset.serialNumber}
                      onChange={(e) =>
                        setNewAsset({
                          ...newAsset,
                          serialNumber: e.target.value,
                        })
                      }
                      placeholder="e.g. ONT-SN1234"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Model</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={newAsset.model}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, model: e.target.value })
                      }
                      placeholder="e.g. ONT-X9100"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Status</label>
                    <select
                      className="form-select"
                      value={newAsset.status}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, status: e.target.value })
                      }
                    >
                      <option value="Available">Available</option>
                      <option value="In Use">In Use</option>
                      <option value="Faulty">Faulty</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Location</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={newAsset.location}
                      onChange={(e) =>
                        setNewAsset({ ...newAsset, location: e.target.value })
                      }
                      placeholder="e.g. Central Store"
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-success">
                  Save Asset
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("menu")}
                  className="btn btn-link ms-2"
                >
                  Cancel
                </button>
              </form>
            </div>
          )}

          {/* --- VIEW 3: UPDATE STATUS FORM (Matches your PUT endpoint) --- */}
          {activeTab === "update" && (
            <div className="animate-fade-in">
              <h5 className="mb-3 border-bottom pb-2">Quick Status Update</h5>
              <p className="text-muted small">
                Endpoint: PUT /api/assets/&#123;id&#125;/status
              </p>
              <form onSubmit={handleUpdateStatus}>
                <div className="mb-3">
                  <label>Asset ID</label>
                  <input
                    type="number"
                    className="form-control"
                    required
                    value={updateData.id}
                    onChange={(e) =>
                      setUpdateData({ ...updateData, id: e.target.value })
                    }
                    placeholder="Enter the ID of the asset"
                  />
                </div>
                <div className="mb-3">
                  <label>New Status</label>
                  <select
                    className="form-select"
                    value={updateData.status}
                    onChange={(e) =>
                      setUpdateData({ ...updateData, status: e.target.value })
                    }
                  >
                    <option value="Active">Active</option>
                    <option value="Retired">Retired</option>
                    <option value="Faulty">Faulty</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-warning">
                  Update Status
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("menu")}
                  className="btn btn-link ms-2"
                >
                  Cancel
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InventoryDashboard;
