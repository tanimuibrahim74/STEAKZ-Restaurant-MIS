import { useEffect, useState } from "react";
import api from "../../services/api";

function Locations() {
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    loadBranches();
  }, []);

  const loadBranches = async () => {
    try {
      const res = await api.get("/branches");
      setBranches(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.82), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2000')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "60px 40px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <h1
          style={{
            color: "#d4af37",
            fontSize: "60px",
            letterSpacing: "4px",
            marginBottom: "15px",
          }}
        >
          STEAKZ LOCATIONS
        </h1>

        <p
          style={{
            color: "#cccccc",
            fontSize: "18px",
          }}
        >
          Discover our premium restaurants across the United Kingdom
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "25px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {branches.map((branch) => (
          <div
            key={branch.branchId}
            style={{
              background: "rgba(15,15,15,0.85)",
              border: "1px solid #d4af37",
              borderRadius: "15px",
              padding: "25px",
              backdropFilter: "blur(10px)",
              transition: "0.3s",
              boxShadow:
                "0 0 20px rgba(212,175,55,0.15)",
            }}
          >
            <h2
              style={{
                color: "#d4af37",
                marginBottom: "15px",
              }}
            >
              {branch.name}
            </h2>

            <p
              style={{
                color: "#ffffff",
                marginBottom: "10px",
              }}
            >
              <strong>City:</strong> {branch.city}
            </p>

            <p
              style={{
                color: "#cccccc",
              }}
            >
              <strong>Address:</strong> {branch.address}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Locations;