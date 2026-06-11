import { useEffect, useState } from "react";
import api from "../services/api";

function Cashier() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/cashier/orders", {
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

  const processPayment = async (orderId) => {
    try {
      const token = localStorage.getItem("token");

      const orderRes = await api.get(
        `/cashier/orders/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const total = orderRes.data.total;

      await api.post(
        "/cashier/payment",
        {
          orderId,
          amount: total,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Payment processed successfully");

      loadOrders();
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  const awaitingPayment = orders.length;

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
          💳 CASHIER DASHBOARD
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
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        <DashboardCard
          title="Awaiting Payment"
          value={awaitingPayment}
        />
      </div>

      <h2
        style={{
          color: "#b8860b",
          marginBottom: "20px",
        }}
      >
        Orders Ready For Payment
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
          No orders awaiting payment.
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
                }}
              >
                Order #{order.orderId}
              </h3>

              <p>Status: {order.status}</p>

              <p>Table: {order.tableId}</p>

              <button
                onClick={() =>
                  processPayment(order.orderId)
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
                Process Payment
              </button>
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
        boxShadow:
          "0 0 20px rgba(184,134,11,0.15)",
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

export default Cashier;