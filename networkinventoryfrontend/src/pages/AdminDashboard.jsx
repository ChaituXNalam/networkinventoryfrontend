import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="card border-danger shadow">
        <div className="card-header bg-danger text-white">
          <h3>🔴 Admin Control Panel</h3>
        </div>
        <div className="card-body">
          <p className="lead">Welcome, Administrator. You have full access.</p>
          <div className="d-grid gap-3">
            <button
              onClick={() => navigate("/inventory")}
              className="btn btn-outline-danger btn-lg"
            >
              Manage Full Inventory (Add/Edit)
            </button>
            <button className="btn btn-outline-dark btn-lg">
              Manage Users (Coming Soon)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
