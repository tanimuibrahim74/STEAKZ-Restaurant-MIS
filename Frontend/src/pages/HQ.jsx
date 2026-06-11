import { useEffect, useState } from "react";
import api from "../services/api";

function HQ() {
  const [dashboard, setDashboard] = useState(null);
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    loadDashboard();
    loadBranches();
  }, []);

  const getToken = () => {
    return localStorage.getItem("token");
  };

  const loadDashboard = async () => {
    try {
      const res = await api.get("/hq/dashboard", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setDashboard(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadBranches = async () => {
    try {
      const res = await api.get("/hq/branches", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setBranches(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "white",
        padding: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            color: "#b8860b",
            letterSpacing: "2px",
          }}
        >
          🌍 STEAKZ HQ DASHBOARD
        </h1>

        <button
          onClick={logout}
          style={{
            background: "#b8860b",
            color: "#000",
            border: "none",
            padding: "12px 25px",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {dashboard && (
        <>
          <h2
            style={{
              color: "#b8860b",
              marginBottom: "25px",
            }}
          >
            Enterprise Overview
          </h2>

          <div
            style={{
              display: "flex",
              gap: "25px",
              flexWrap: "wrap",
              marginBottom: "50px",
            }}
          >
            <DashboardCard
              title="Total Orders"
              value={dashboard.totalOrders}
            />

            <DashboardCard
              title="Total Branches"
              value={dashboard.totalBranches}
            />

            <DashboardCard
              title="Total Users"
              value={dashboard.totalUsers}
            />

            <DashboardCard
              title="Paid Orders"
              value={dashboard.paidOrders}
            />
          </div>
        </>
      )}

      <h2
        style={{
          color: "#b8860b",
          marginBottom: "25px",
        }}
      >
        Branch Performance
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {branches.map((branch) => (
          <div
            key={branch.branchId}
            style={{
              background: "#111",
              border: "1px solid #b8860b",
              borderRadius: "15px",
              padding: "25px",
              boxShadow:
                "0 0 20px rgba(184,134,11,0.15)",
            }}
          >
            <h3
              style={{
                color: "#b8860b",
                marginBottom: "15px",
              }}
            >
              {branch.name}
            </h3>

            <p style={{ color: "#ffffff" }}>
              City: {branch.city}
            </p>

            <p style={{ color: "#cccccc" }}>
              Total Orders: {branch.totalOrders}
            </p>

            <p style={{ color: "#cccccc" }}>
              Total Staff: {branch.totalStaff}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardCard({ title, value }) {
  return (
    <div
      style={{
        background: "#111",
        border: "1px solid #b8860b",
        borderRadius: "15px",
        padding: "30px",
        minWidth: "220px",
        boxShadow:
          "0 0 20px rgba(184,134,11,0.15)",
      }}
    >
      <h3
        style={{
          color: "#cccccc",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          color: "#b8860b",
          fontSize: "50px",
          margin: 0,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default HQ;