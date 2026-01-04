import { useEffect, useState } from "react";
import api from "../services/api";

const Inventory = () => {
  const [data, setData] = useState({
    headends: [],
    switches: [],
    fdhs: [],
    splitters: [],
    assets: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const res = await Promise.all([
        api.get("/api/headends"),
        api.get("/api/switches"),
        api.get("/api/fdh"),
        api.get("/api/splitters"),
        api.get("/api/assets"),
      ]);

      setData({
        headends: res[0].data,
        switches: res[1].data,
        fdhs: res[2].data,
        splitters: res[3].data,
        assets: res[4].data,
      });

      setLoading(false);
    } catch (e) {
      setError("Failed to load inventory");
      setLoading(false);
    }
  };

  /* ---------------- CRUD ACTIONS ---------------- */

  const deleteItem = async (type, id) => {
    if (!window.confirm("Are you sure?")) return;
    await api.delete(`/api/${type}/${id}`);
    fetchAll();
  };

  /* ---------------- TABLE RENDER ---------------- */

  const renderTable = (title, type, items, showPorts = false) => (
    <div className="card shadow mb-5">
      <div className="card-header bg-primary text-white d-flex justify-content-between">
        <h5>{title}</h5>
        <span className="badge bg-dark">{items.length}</span>
      </div>

      <div className="table-responsive">
        <table className="table table-striped mb-0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              {showPorts && <th>Total Ports</th>}
              {showPorts && <th>Used</th>}
              {showPorts && <th>Available</th>}
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map((i) => (
              <tr key={i.id}>
                <td>{i.id}</td>
                <td>{i.name || i.model || "-"}</td>

                {showPorts && <td>{i.totalPorts}</td>}
                {showPorts && <td>{i.usedPorts}</td>}
                {showPorts && <td>{i.totalPorts - i.usedPorts}</td>}

                <td>
                  <span className="badge bg-success">
                    {i.status || "ACTIVE"}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteItem(type, i.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" />
      </div>
    );

  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4">Network Inventory</h2>

      {renderTable("Headends", "headends", data.headends)}
      {renderTable("Switches", "switches", data.switches, true)}
      {renderTable("FDHs", "fdh", data.fdhs)}
      {renderTable("Splitters", "splitters", data.splitters, true)}
      {renderTable("Assets (ONTs)", "assets", data.assets)}
    </div>
  );
};

export default Inventory;
