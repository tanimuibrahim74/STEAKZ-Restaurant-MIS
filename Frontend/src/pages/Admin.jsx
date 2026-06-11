import { useEffect, useState } from "react";
import api from "../services/api";

function Admin() {
  const [users, setUsers] = useState([]);
  const [branches, setBranches] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("No token found");
        return;
      }

      const usersRes = await api.get("/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const branchesRes = await api.get("/admin/branches", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(usersRes.data);
      setBranches(branchesRes.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load admin data");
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
          🥩 STEAKZ ADMIN DASHBOARD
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

      {error && (
        <p style={{ color: "#ff6b6b" }}>
          {error}
        </p>
      )}

      <h2
        style={{
          color: "#b8860b",
          marginBottom: "25px",
        }}
      >
        System Overview
      </h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          marginBottom: "50px",
        }}
      >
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
            Total Users
          </h3>

          <h1
            style={{
              color: "#b8860b",
              fontSize: "50px",
              margin: 0,
            }}
          >
            {users.length}
          </h1>
        </div>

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
            Total Branches
          </h3>

          <h1
            style={{
              color: "#b8860b",
              fontSize: "50px",
              margin: 0,
            }}
          >
            {branches.length}
          </h1>
        </div>
      </div>

      <h2
        style={{
          color: "#b8860b",
          marginBottom: "25px",
        }}
      >
        Restaurant Branches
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
                marginBottom: "10px",
              }}
            >
              {branch.name}
            </h3>

            <p
              style={{
                color: "#ffffff",
                marginBottom: "5px",
              }}
            >
              {branch.city}
            </p>

            <p
              style={{
                color: "#cccccc",
                fontSize: "14px",
              }}
            >
              {branch.address}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;