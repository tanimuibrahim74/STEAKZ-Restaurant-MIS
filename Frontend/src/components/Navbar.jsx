function Navbar({ setPage, setShowLogin }) {
  return (
    <div
      style={{
        background: "#0d0d0d",
        color: "white",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "2px solid #d4af37",
      }}
    >
      <h2
        style={{
          margin: 0,
          color: "#d4af37",
        }}
      >
        🥩 STEAKZ
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        <span onClick={() => setPage("home")}>
          Home
        </span>

        <span onClick={() => setPage("menu")}>
          Menu
        </span>

        <span onClick={() => setPage("promotions")}>
          Promotions
        </span>

        <span onClick={() => setPage("locations")}>
          Locations
        </span>

        <span
          onClick={() => setShowLogin(true)}
          style={{
            color: "#d4af37",
          }}
        >
          Login
        </span>
      </div>
    </div>
  );
}

export default Navbar;