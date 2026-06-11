import { useEffect, useState } from "react";
import api from "../services/api";

function BranchManager() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/bm/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  const pendingOrders = orders.filter(
    (o) => o.status === "PENDING"
  ).length;

  const completedOrders = orders.filter(
    (o) => o.status === "COMPLETED"
  ).length;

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
          🏢 BRANCH MANAGER DASHBOARD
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

      <h2
        style={{
          color: "#b8860b",
          marginBottom: "25px",
        }}
      >
        Branch Overview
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
          value={orders.length}
        />

        <DashboardCard
          title="Pending Orders"
          value={pendingOrders}
        />

        <DashboardCard
          title="Completed Orders"
          value={completedOrders}
        />
      </div>

      <h2
        style={{
          color: "#b8860b",
          marginBottom: "25px",
        }}
      >
        Branch Orders
      </h2>

      {orders.length === 0 ? (
        <div
          style={{
            background: "#111",
            border: "1px solid #b8860b",
            borderRadius: "15px",
            padding: "25px",
          }}
        >
          No orders found.
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "20px",
          }}
        >
          {orders.map((order) => (
            <div
              key={order.orderId}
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
                Order #{order.orderId}
              </h3>

              <p style={{ color: "#ffffff" }}>
                Status: {order.status}
              </p>

              <p style={{ color: "#cccccc" }}>
                Table: {order.tableId}
              </p>
            </div>
          ))}
        </div>
      )}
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

export default BranchManager;