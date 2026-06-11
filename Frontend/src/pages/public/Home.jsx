import steakVideo from "../../assets/videos/steak-hero.mp4";

function Home({ setPage }) {
  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source src={steakVideo} type="video/mp4" />
      </video>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.75)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "80px",
            color: "#b8860b",
            marginBottom: "20px",
            letterSpacing: "4px",
          }}
        >
          STEAKZ
        </h1>

        <h2
          style={{
            fontSize: "32px",
            marginBottom: "20px",
            color: "#f5f5f5",
          }}
        >
          Premium Steakhouse Experience
        </h2>

        <p
          style={{
            maxWidth: "700px",
            fontSize: "20px",
            lineHeight: "1.6",
            marginBottom: "40px",
            color: "#d0d0d0",
          }}
        >
          Experience expertly grilled steaks, exceptional service,
          and unforgettable dining across the United Kingdom.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => setPage("menu")}
            style={{
              background: "#b8860b",
              color: "#000",
              border: "none",
              padding: "15px 35px",
              fontSize: "18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow:
                "0 0 20px rgba(184,134,11,0.5)",
            }}
          >
            View Menu
          </button>

          <button
            onClick={() => setPage("locations")}
            style={{
              background: "transparent",
              color: "#b8860b",
              border: "2px solid #b8860b",
              padding: "15px 35px",
              fontSize: "18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Discover Locations
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;