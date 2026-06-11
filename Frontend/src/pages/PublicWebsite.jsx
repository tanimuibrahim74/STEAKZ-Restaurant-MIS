import { useState } from "react";

import Navbar from "../components/Navbar";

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
    <div>
      <Navbar
        setPage={setPage}
        setShowLogin={setShowLogin}
      />

      {renderPage()}
    </div>
  );
}

export default PublicWebsite;