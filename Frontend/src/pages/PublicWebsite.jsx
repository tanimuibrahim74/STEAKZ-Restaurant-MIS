import { useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import Home from "./public/Home";
import Menu from "./public/Menu";
import Promotions from "./public/Promotions";
import Locations from "./public/Locations";

function PublicWebsite({ setShowLogin }) {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "menu":
        return <Menu />;

      case "promotions":
        return <Promotions />;

      case "locations":
        return <Locations />;

      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div
      style={{
        background: "#0e0700",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar
        setPage={setPage}
        setShowLogin={setShowLogin}
      />

      <main
        style={{
          flex: 1,
        }}
      >
        {renderPage()}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}

export default PublicWebsite;