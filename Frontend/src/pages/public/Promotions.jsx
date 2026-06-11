import { useEffect, useState } from "react";
import api from "../../services/api";

function Promotions() {
  const [promotions, setPromotions] = useState([]);

  useEffect(() => {
    loadPromotions();
  }, []);

  const loadPromotions = async () => {
    try {
      const res = await api.get("/promotions");
      setPromotions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000')",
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
          VIP PROMOTIONS
        </h1>

        <p
          style={{
            color: "#cccccc",
            fontSize: "18px",
          }}
        >
          Exclusive dining offers available for a limited time
        </p>
      </div>

      {promotions.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "#ffffff",
            fontSize: "20px",
          }}
        >
          No promotions available.
        </div>
      ) : (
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
          {promotions.map((promo) => (
            <div
              key={promo.promotionId}
              style={{
                background: "rgba(15,15,15,0.85)",
                border: "1px solid #d4af37",
                borderRadius: "15px",
                padding: "25px",
                backdropFilter: "blur(10px)",
                boxShadow:
                  "0 0 20px rgba(212,175,55,0.15)",
              }}
            >
              <div
                style={{
                  color: "#d4af37",
                  fontSize: "14px",
                  letterSpacing: "2px",
                  marginBottom: "10px",
                }}
              >
                EXCLUSIVE OFFER
              </div>

              <h2
                style={{
                  color: "#ffffff",
                  marginBottom: "15px",
                }}
              >
                {promo.title}
              </h2>

              <p
                style={{
                  color: "#cccccc",
                  marginBottom: "20px",
                }}
              >
                {promo.description}
              </p>

              {promo.branch && (
                <div
                  style={{
                    color: "#d4af37",
                    fontWeight: "bold",
                  }}
                >
                  📍 {promo.branch.name}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Promotions;