import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";
import InventoryDashboard from "./InventoryDashboard"; // <--- Ensure this file exists

const Dashboard = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true); // <--- 1. Add Loading State

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // Check if the token actually has a role
        if (decoded.role) {
          setRole(decoded.role);
        } else {
          console.error("Token missing role claim");
          localStorage.removeItem("token");
          navigate("/");
        }
      } catch (error) {
        console.error("Invalid Token", error);
        localStorage.removeItem("token");
        navigate("/");
      }
    } else {
      navigate("/");
    }
    setLoading(false); // <--- 2. Stop loading after check is done
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // --- LOGIC TO CHOOSE DASHBOARD ---
  const getDashboardComponent = () => {
    switch (role) {
      case "ROLE_ADMIN":
        return <AdminDashboard />;
      case "ROLE_INVENTORY": // <--- Inventory Manager Role
        return <InventoryDashboard />;
      case "ROLE_USER":
        return <UserDashboard />;
      default:
        // Only show this warning if we are NOT loading and still have no role
        return (
          <div className="alert alert-warning mt-4">
            Access Denied: Unknown Role ({role})
          </div>
        );
    }
  };

  // 3. Show a spinner while checking the token (Prevents "Unknown Role" flash)
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Common Navbar for All Roles */}
      <nav className="navbar navbar-light bg-light mb-4 px-4 shadow-sm">
        <span className="navbar-brand mb-0 h1">Telecom System</span>
        <div className="d-flex align-items-center">
          <span className="me-3 text-muted">
            {role ? role.replace("ROLE_", "") : "User"}
          </span>
          <button onClick={handleLogout} className="btn btn-sm btn-danger">
            Logout
          </button>
        </div>
      </nav>

      {/* Render the specific dashboard based on Role */}
      {getDashboardComponent()}
    </div>
  );
};

export default Dashboard;
