import steakVideo from "../../assets/videos/steak-hero.mp4";

const PILLARS = [
  {
    symbol: "I",
    title: "Our Heritage",
    body:
      "Born in London in 2020, STEAKZ set out to redefine the British steakhouse. Seven iconic locations, one uncompromising standard of excellence.",
  },
  {
    symbol: "II",
    title: "Prime Cuts",
    body:
      "Every steak is sourced from USDA Prime and 28-day dry-aged British farms. From the 300g ribeye to the show-stopping 1kg Tomahawk — cut with precision, cooked to perfection.",
  },
  {
    symbol: "III",
    title: "The Experience",
    body:
      "Sommelier-curated wine lists, attentive table service and an atmosphere that moves effortlessly from business dining to an intimate evening — this is modern British fine dining.",
  },
];

function Home({ setPage }) {
  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <div style={{ position: "relative", height: "calc(100vh - 72px)", overflow: "hidden" }}>
        {/* Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        >
          <source src={steakVideo} type="video/mp4" />
        </video>

        {/* Warm overlay — reduced opacity so video breathes */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(160deg, rgba(12,5,0,0.58) 0%, rgba(20,8,0,0.50) 60%, rgba(10,4,0,0.68) 100%)",
          }}
        />

        {/* Hero Content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "40px 20px",
          }}
        >
          {/* Decorative rule */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "28px" }}>
            <div style={{ width: "60px", height: "1px", background: "rgba(201,160,80,0.6)" }} />
            <span
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: "9px",
                letterSpacing: "5px",
                color: "rgba(201,160,80,0.7)",
                textTransform: "uppercase",
              }}
            >
              Est. 2020 · United Kingdom
            </span>
            <div style={{ width: "60px", height: "1px", background: "rgba(201,160,80,0.6)" }} />
          </div>

          {/* Brand name */}
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(72px, 12vw, 130px)",
              fontWeight: "300",
              color: "#f0e6cc",
              letterSpacing: "18px",
              lineHeight: 1,
              marginBottom: "16px",
              textShadow: "0 2px 40px rgba(0,0,0,0.5)",
            }}
          >
            STEAKZ
          </h1>

          {/* Tagline */}
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(18px, 2.5vw, 26px)",
              fontWeight: "300",
              color: "#c9a050",
              letterSpacing: "3px",
              marginBottom: "36px",
            }}
          >
            Where fire meets finesse.
          </p>

          {/* Description */}
          <p
            style={{
              maxWidth: "560px",
              fontSize: "15px",
              fontWeight: "300",
              lineHeight: "1.9",
              marginBottom: "52px",
              color: "rgba(240, 230, 204, 0.75)",
              letterSpacing: "0.5px",
            }}
          >
            Expertly grilled prime cuts, award-winning wine pairings, and
            exceptional hospitality — across seven iconic British locations.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", justifyContent: "center" }}>
            <button className="hero-btn-primary" onClick={() => setPage("menu")}>
              Explore Menu
            </button>
            <button className="hero-btn-secondary" onClick={() => setPage("locations")}>
              Find a Location
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: 0.5,
          }}
        >
          <span
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "9px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#c9a050",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "36px",
              background: "linear-gradient(to bottom, #c9a050, transparent)",
            }}
          />
        </div>
      </div>

      {/* ── Three Pillars ─────────────────────────────────────────── */}
      <div
        style={{
          background: "#0e0700",
          padding: "90px 60px",
        }}
      >
        {/* Section label */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <div className="gold-rule">
            <span className="gold-rule-span">The Steakz Standard</span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "60px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {PILLARS.map((p) => (
            <div key={p.symbol} className="feature-pillar">
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "11px",
                  letterSpacing: "4px",
                  color: "#c9a050",
                  marginBottom: "20px",
                  textTransform: "uppercase",
                }}
              >
                {p.symbol}
              </div>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "26px",
                  fontWeight: "400",
                  color: "#f0e6cc",
                  marginBottom: "16px",
                  letterSpacing: "1px",
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: "1.9",
                  color: "#9a8060",
                  fontWeight: "300",
                }}
              >
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Call to Action Banner ─────────────────────────────────── */}
      <div
        style={{
          background: "linear-gradient(135deg, #1e0f03 0%, #2e1a08 50%, #1e0f03 100%)",
          borderTop: "1px solid rgba(201,160,80,0.15)",
          borderBottom: "1px solid rgba(201,160,80,0.15)",
          padding: "80px 40px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: "300",
            color: "#f0e6cc",
            letterSpacing: "4px",
            marginBottom: "20px",
          }}
        >
          Exclusive Dining Offers
        </h2>
        <p
          style={{
            color: "#9a8060",
            fontSize: "15px",
            marginBottom: "36px",
            fontWeight: "300",
            letterSpacing: "0.5px",
          }}
        >
          Discover seasonal promotions, set menus and exclusive events at a location near you.
        </p>
        <button
          className="hero-btn-primary"
          onClick={() => setPage("promotions")}
          style={{ display: "inline-block" }}
        >
          View Offers
        </button>
      </div>
    </div>
  );
}

export default Home;