import { useEffect, useState } from "react";
import api from "../services/api";

function BranchManager() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    orders: 0,
    staff: 0,
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    loadDashboard();
    loadOrders();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/bm/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadOrders = async () => {
    try {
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
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0e0700",
        color: "#f0e6cc",
        padding: "40px",
      }}
    >
      {/* Header */}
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
            color: "#c9a050",
            margin: 0,
          }}
        >
          Branch Manager Dashboard
        </h1>

        <button
          onClick={logout}
          style={{
            background: "#c9a050",
            color: "#000",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={() => setActiveTab("dashboard")}
          style={{
            padding: "12px 20px",
            background:
              activeTab === "dashboard" ? "#c9a050" : "#16100a",
            color:
              activeTab === "dashboard" ? "#000" : "#f0e6cc",
            border: "1px solid #c9a050",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Dashboard
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          style={{
            padding: "12px 20px",
            background:
              activeTab === "orders" ? "#c9a050" : "#16100a",
            color:
              activeTab === "orders" ? "#000" : "#f0e6cc",
            border: "1px solid #c9a050",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Orders
        </button>

        <button
          onClick={() => setActiveTab("reports")}
          style={{
            padding: "12px 20px",
            background:
              activeTab === "reports" ? "#c9a050" : "#16100a",
            color:
              activeTab === "reports" ? "#000" : "#f0e6cc",
            border: "1px solid #c9a050",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Reports
        </button>
      </div>

      {/* Dashboard */}
      {activeTab === "dashboard" && (
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <DashboardCard
            title="Total Orders"
            value={stats.orders}
          />

          <DashboardCard
            title="Branch Staff"
            value={stats.staff}
          />
        </div>
      )}

      {/* Orders */}
      {activeTab === "orders" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {orders.map((order) => (
            <div
              key={order.orderId}
              style={{
                background: "#16100a",
                border: "1px solid #c9a050",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h3>Order #{order.orderId}</h3>
              <p>Status: {order.status}</p>
              <p>Table: {order.tableId}</p>
            </div>
          ))}
        </div>
      )}

      {/* Reports */}
      {activeTab === "reports" && (
        <div
          style={{
            background: "#16100a",
            border: "1px solid #c9a050",
            borderRadius: "12px",
            padding: "30px",
          }}
        >
          <h2 style={{ color: "#c9a050" }}>
            Branch Reports
          </h2>

          <p>Total Orders: {stats.orders}</p>
          <p>Total Staff: {stats.staff}</p>
        </div>
      )}
    </div>
  );
}

function DashboardCard({ title, value }) {
  return (
    <div
      style={{
        background: "#16100a",
        border: "1px solid #c9a050",
        borderRadius: "12px",
        padding: "30px",
        minWidth: "220px",
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          color: "#c9a050",
          fontSize: "48px",
          margin: 0,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default BranchManager;