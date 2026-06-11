import { useState } from "react";

function Navbar({ setPage, setShowLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "rgba(18, 8, 2, 0.97)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(201, 160, 80, 0.3)",
        padding: "0 60px",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        onClick={() => setPage("home")}
        style={{
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          gap: "2px",
        }}
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "26px",
            fontWeight: "600",
            letterSpacing: "8px",
            color: "#c9a050",
            lineHeight: 1,
          }}
        >
          STEAKZ
        </span>

        <span
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "8px",
            fontWeight: "600",
            letterSpacing: "4px",
            color: "rgba(201, 160, 80, 0.55)",
            textTransform: "uppercase",
          }}
        >
          Premium Steakhouse
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "40px",
        }}
      >
        <span
          className="nav-link"
          onClick={() => setPage("home")}
        >
          Home
        </span>

        <span
          className="nav-link"
          onClick={() => setPage("menu")}
        >
          Menu
        </span>

        <span
          className="nav-link"
          onClick={() => setPage("promotions")}
        >
          Offers
        </span>

        <span
          className="nav-link"
          onClick={() => setPage("locations")}
        >
          Locations
        </span>

        <span
          className="nav-link-cta"
          onClick={() => setShowLogin(true)}
        >
          Staff Login
        </span>
      </div>
    </nav>
  );
}

export default Navbar;