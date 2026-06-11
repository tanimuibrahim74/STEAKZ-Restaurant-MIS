import { useEffect, useState } from "react";
import api from "../services/api";

function Admin() {
  const [users, setUsers] = useState([]);
  const [branches, setBranches] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");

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

      const promotionsRes = await api.get("/admin/promotions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(usersRes.data);
      setBranches(branchesRes.data);
      setPromotions(promotionsRes.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load admin data");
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
          marginBottom: "30px",
        }}
      >
        <h1 style={{ color: "#c9a050" }}>
          STEAKZ Admin Dashboard
        </h1>

        <button
          className="hero-btn-primary"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Navigation */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        <button
          className="hero-btn-primary"
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>

        <button
          className="hero-btn-primary"
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>

        <button
          className="hero-btn-primary"
          onClick={() => setActiveTab("branches")}
        >
          Branches
        </button>

        <button
          className="hero-btn-primary"
          onClick={() => setActiveTab("promotions")}
        >
          Promotions
        </button>
      </div>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {/* DASHBOARD */}

      {activeTab === "dashboard" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
          }}
        >
          <DashboardCard
            title="Total Users"
            value={users.length}
          />

          <DashboardCard
            title="Total Branches"
            value={branches.length}
          />

          <DashboardCard
            title="Promotions"
            value={promotions.length}
          />
        </div>
      )}

      {/* USERS */}

      {activeTab === "users" && (
        <>
          <h2
            style={{
              color: "#c9a050",
              marginBottom: "20px",
            }}
          >
            System Users
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(320px,1fr))",
              gap: "20px",
            }}
          >
            {users.map((user) => (
              <div
                key={user.userId}
                style={{
                  background: "#16100a",
                  border: "1px solid #c9a050",
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <h3>{user.name}</h3>

                <p>{user.email}</p>

                <p>{user.role}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* BRANCHES */}

      {activeTab === "branches" && (
        <>
          <h2
            style={{
              color: "#c9a050",
              marginBottom: "20px",
            }}
          >
            Restaurant Branches
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(320px,1fr))",
              gap: "20px",
            }}
          >
            {branches.map((branch) => (
              <div
                key={branch.branchId}
                style={{
                  background: "#16100a",
                  border: "1px solid #c9a050",
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <h3>{branch.name}</h3>

                <p>{branch.city}</p>

                <p>{branch.address}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* PROMOTIONS */}

      {activeTab === "promotions" && (
        <>
          <h2
            style={{
              color: "#c9a050",
              marginBottom: "20px",
            }}
          >
            Promotions
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(320px,1fr))",
              gap: "20px",
            }}
          >
            {promotions.map((promo) => (
              <div
                key={promo.promotionId}
                style={{
                  background: "#16100a",
                  border: "1px solid #c9a050",
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <h3>{promo.title}</h3>

                <p>{promo.description}</p>

                <p>
                  Branch:{" "}
                  {promo.branch?.name || "N/A"}
                </p>
              </div>
            ))}
          </div>
        </>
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
        padding: "25px",
      }}
    >
      <h3 style={{ color: "#c9a050" }}>
        {title}
      </h3>

      <h1>{value}</h1>
    </div>
  );
}

export default Admin;