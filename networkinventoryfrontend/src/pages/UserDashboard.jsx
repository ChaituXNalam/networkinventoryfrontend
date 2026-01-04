import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="card border-primary shadow">
        <div className="card-header bg-primary text-white">
          <h3>🔵 Engineer Workspace</h3>
        </div>
        <div className="card-body">
          <p className="lead">
            Welcome, Field Engineer. You have view-only access.
          </p>
          <div className="d-grid gap-3">
            <button
              onClick={() => navigate("/inventory")}
              className="btn btn-outline-primary btn-lg"
            >
              View Network Inventory
            </button>
            <button className="btn btn-outline-secondary btn-lg">
              My Assigned Tasks
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
