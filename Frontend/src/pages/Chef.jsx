import { useEffect, useState } from "react";
import api from "../services/api";

function Chef() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/chef/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markPreparing = async (orderId) => {
    try {
      const token = localStorage.getItem("token");

      await api.patch(
        `/chef/orders/${orderId}/preparing`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      loadOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const markReady = async (orderId) => {
    try {
      const token = localStorage.getItem("token");

      await api.patch(
        `/chef/orders/${orderId}/ready`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      loadOrders();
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

  const preparingOrders = orders.filter(
    (o) => o.status === "PREPARING"
  ).length;

  const readyOrders = orders.filter(
    (o) => o.status === "READY"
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
          }}
        >
          👨‍🍳 KITCHEN DASHBOARD
        </h1>

        <button
          onClick={logout}
          style={{
            background: "#b8860b",
            color: "#000",
            border: "none",
            padding: "12px 25px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        <DashboardCard
          title="Pending"
          value={pendingOrders}
        />

        <DashboardCard
          title="Preparing"
          value={preparingOrders}
        />

        <DashboardCard
          title="Ready"
          value={readyOrders}
        />
      </div>

      <h2
        style={{
          color: "#b8860b",
          marginBottom: "20px",
        }}
      >
        Kitchen Queue
      </h2>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <div
          style={{
            background: "#111",
            border: "1px solid #b8860b",
            borderRadius: "15px",
            padding: "25px",
          }}
        >
          No active orders.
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
              }}
            >
              <h3
                style={{
                  color: "#b8860b",
                }}
              >
                Order #{order.orderId}
              </h3>

              <p>Status: {order.status}</p>

              <p>Table: {order.tableId}</p>

              <p>
                Items: {order.orderItems?.length || 0}
              </p>

              {order.status === "PENDING" && (
                <button
                  onClick={() =>
                    markPreparing(order.orderId)
                  }
                  style={{
                    background: "#b8860b",
                    color: "#000",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Start Preparing
                </button>
              )}

              {order.status === "PREPARING" && (
                <button
                  onClick={() =>
                    markReady(order.orderId)
                  }
                  style={{
                    background: "#b8860b",
                    color: "#000",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Mark Ready
                </button>
              )}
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
        padding: "25px",
        minWidth: "220px",
      }}
    >
      <h3 style={{ color: "#cccccc" }}>
        {title}
      </h3>

      <h1 style={{ color: "#b8860b" }}>
        {value}
      </h1>
    </div>
  );
}

export default Chef;