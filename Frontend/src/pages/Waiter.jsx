import { useEffect, useState } from "react";
import api from "../services/api";

function Waiter() {
  const [tables, setTables] = useState([]);
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);

  const [tableId, setTableId] = useState("");
  const [menuItemId, setMenuItemId] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [message, setMessage] = useState("");

  useEffect(() => {
    loadTables();
    loadMenu();
    loadOrders();
  }, []);

  const getToken = () => {
    return localStorage.getItem("token");
  };

  const loadTables = async () => {
    try {
      const res = await api.get("/waiter/tables", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setTables(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadMenu = async () => {
    try {
      const res = await api.get("/menu");
      setMenu(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadOrders = async () => {
    try {
      const res = await api.get("/waiter/orders", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const createOrder = async () => {
    try {
      await api.post(
        "/waiter/orders",
        {
          tableId: Number(tableId),
          items: [
            {
              menuItemId: Number(menuItemId),
              quantity: Number(quantity),
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      setMessage("✅ Order created successfully");
      loadOrders();
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create order");
    }
  };

  const markServed = async (orderId) => {
    try {
      await api.patch(
        `/waiter/orders/${orderId}/served`,
        {},
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      loadOrders();
      setMessage("✅ Order marked as served");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to mark order served");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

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
          🍽️ WAITER PORTAL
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

      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          marginBottom: "40px",
        }}
      >
        <DashboardCard
          title="Active Orders"
          value={orders.length}
        />

        <DashboardCard
          title="Ready Orders"
          value={readyOrders}
        />
      </div>

      <div
        style={{
          background: "#111",
          border: "1px solid #b8860b",
          borderRadius: "15px",
          padding: "25px",
          marginBottom: "40px",
        }}
      >
        <h2 style={{ color: "#b8860b" }}>
          Create Order
        </h2>

        <select
          value={tableId}
          onChange={(e) => setTableId(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "12px",
            background: "#222",
            color: "white",
          }}
        >
          <option value="">Select Table</option>

          {tables.map((table) => (
            <option
              key={table.tableId}
              value={table.tableId}
            >
              {table.tableNumber}
            </option>
          ))}
        </select>

        <select
          value={menuItemId}
          onChange={(e) => setMenuItemId(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "12px",
            background: "#222",
            color: "white",
          }}
        >
          <option value="">Select Menu Item</option>

          {menu.map((item) => (
            <option
              key={item.menuItemId}
              value={item.menuItemId}
            >
              {item.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            background: "#222",
            color: "white",
            border: "none",
          }}
        />

        <button
          onClick={createOrder}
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
          Create Order
        </button>

        <p>{message}</p>
      </div>

      <h2 style={{ color: "#b8860b" }}>
        Active Orders
      </h2>

      {orders.length === 0 ? (
        <p>No active orders.</p>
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

              {order.status === "READY" && (
                <button
                  onClick={() =>
                    markServed(order.orderId)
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
                  Mark Served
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

export default Waiter;