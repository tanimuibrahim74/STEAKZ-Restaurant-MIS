const FOOTER_LINKS = [
  { label: "Menu",       page: "menu"       },
  { label: "Offers",     page: "promotions" },
  { label: "Locations",  page: "locations"  },
];

function Footer({ setPage }) {
  return (
    <footer
      style={{
        background: "#080400",
        borderTop: "1px solid rgba(201,160,80,0.15)",
        padding: "64px 60px 36px",
      }}
    >
      {/* ── Top row ─────────────────────────────────────────────── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "start",
          gap: "40px",
          marginBottom: "56px",
          maxWidth: "1240px",
          margin: "0 auto 56px",
        }}
      >
        {/* Brand */}
        <div>
          <div
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "28px",
              fontWeight: "600",
              letterSpacing: "8px",
              color: "#c9a050",
              lineHeight: 1,
              marginBottom: "6px",
            }}
          >
            STEAKZ
          </div>
          <div
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "8px",
              fontWeight: "600",
              letterSpacing: "4px",
              color: "rgba(201,160,80,0.45)",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Premium Steakhouse
          </div>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "14px",
              fontStyle: "italic",
              color: "#5a4830",
              lineHeight: "1.8",
              maxWidth: "280px",
              fontWeight: "300",
            }}
          >
            Seven iconic British locations. One uncompromising standard of excellence.
          </p>
        </div>

        {/* Centre ornament */}
        <div style={{ textAlign: "center", paddingTop: "4px" }}>
          <div
            style={{
              width: "1px",
              height: "90px",
              background: "linear-gradient(to bottom, transparent, rgba(201,160,80,0.3), transparent)",
              margin: "0 auto",
            }}
          />
        </div>

        {/* Navigation */}
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "9px",
              fontWeight: "700",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "rgba(201,160,80,0.4)",
              marginBottom: "18px",
            }}
          >
            Explore
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-end" }}>
            {FOOTER_LINKS.map((link) => (
              <span
                key={link.page}
                onClick={() => setPage(link.page)}
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "12px",
                  fontWeight: "600",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "#7a6040",
                  cursor: "pointer",
                  transition: "color 0.25s",
                  userSelect: "none",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#c9a050")}
                onMouseLeave={(e) => (e.target.style.color = "#7a6040")}
              >
                {link.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Divider ─────────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,160,80,0.15), transparent)",
          marginBottom: "28px",
        }}
      />

      {/* ── Bottom row ──────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "11px",
            color: "#3a2a18",
            letterSpacing: "1px",
            fontWeight: "400",
          }}
        >
          © {new Date().getFullYear()} STEAKZ Restaurant Group. All rights reserved.
        </p>
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "11px",
            color: "#3a2a18",
            letterSpacing: "1px",
            fontWeight: "400",
          }}
        >
          Est. 2020 &nbsp;·&nbsp; Seven UK Locations &nbsp;·&nbsp; Allergen information available on request
        </p>
      </div>
    </footer>
  );
}

export default Footer;