import { useEffect, useState } from "react";
import api from "../../services/api";

import ribeyeImg from "../../assets/images/ribeye.jpg";
import sirloinImg from "../../assets/images/sirloin.jpg";
import burgerImg from "../../assets/images/burger.jpg";
import friesImg from "../../assets/images/fries.jpg";
import cokeImg from "../../assets/images/coke.jpg";

import garlicBreadImg from "../../assets/images/garlicbread.jpg";
import wingsImg from "../../assets/images/wings.jpg";
import calamariImg from "../../assets/images/calamari.jpg";
import tomahawkImg from "../../assets/images/tomahawk.jpg";
import filletImg from "../../assets/images/fillet.jpg";
import wagyuImg from "../../assets/images/wagyu.jpg";
import onionRingsImg from "../../assets/images/onionrings.jpg";
import cheesecakeImg from "../../assets/images/cheesecake.jpg";
import brownieImg from "../../assets/images/brownie.jpg";
import coffeeImg from "../../assets/images/coffee.jpg";
import teaImg from "../../assets/images/tea.jpg";
import juiceImg from "../../assets/images/fresh juices.jpg";
import sodasImg from "../../assets/images/sodas.jpg";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    try {
      const res = await api.get("/menu");
      setMenuItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

 const getImage = (name) => {
  const itemName = name.toLowerCase();

  if (itemName.includes("garlic")) return garlicBreadImg;
  if (itemName.includes("wing")) return wingsImg;
  if (itemName.includes("calamari")) return calamariImg;

  if (itemName.includes("tomahawk")) return tomahawkImg;
  if (itemName.includes("wagyu")) return wagyuImg;
  if (itemName.includes("fillet")) return filletImg;
  if (itemName.includes("ribeye")) return ribeyeImg;
  if (itemName.includes("sirloin")) return sirloinImg;

  if (itemName.includes("burger")) return burgerImg;

  if (itemName.includes("fries")) return friesImg;
  if (itemName.includes("onion")) return onionRingsImg;

  if (itemName.includes("cheesecake")) return cheesecakeImg;
  if (itemName.includes("brownie")) return brownieImg;

  if (itemName.includes("coffee")) return coffeeImg;
  if (itemName.includes("tea")) return teaImg;
  if (itemName.includes("juice")) return juiceImg;
  if (itemName.includes("cola")) return cokeImg;
  if (itemName.includes("soft")) return sodasImg;

  return ribeyeImg;
}; 
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.88), rgba(0,0,0,0.92)), url('https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000')",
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
            color: "#b8860b",
            fontSize: "60px",
            letterSpacing: "4px",
            marginBottom: "15px",
          }}
        >
          STEAKZ MENU
        </h1>

        <p
          style={{
            color: "#cccccc",
            fontSize: "18px",
          }}
        >
          Premium Steaks • Burgers • Drinks
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "30px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {menuItems.map((item) => (
          <div
            key={item.menuItemId}
            style={{
              background: "rgba(15,15,15,0.88)",
              border: "1px solid #b8860b",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow:
                "0 0 20px rgba(184,134,11,0.15)",
              transition: "0.3s",
            }}
          >
            <img
              src={getImage(item.name)}
              alt={item.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                padding: "25px",
              }}
            >
              <h2
                style={{
                  color: "#b8860b",
                  marginBottom: "10px",
                }}
              >
                {item.name}
              </h2>

              <p
                style={{
                  color: "#cccccc",
                  marginBottom: "20px",
                  minHeight: "45px",
                }}
              >
                {item.description}
              </p>

              <div
                style={{
                  color: "#ffffff",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
              >
                £{Number(item.price).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;