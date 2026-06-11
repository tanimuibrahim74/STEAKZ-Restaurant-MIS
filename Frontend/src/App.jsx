import { useState } from "react";
import api from "./services/api";

import PublicWebsite from "./pages/PublicWebsite";

import Admin from "./pages/Admin";
import HQ from "./pages/HQ";
import BranchManager from "./pages/BranchManager";
import Waiter from "./pages/Waiter";
import Chef from "./pages/Chef";
import Cashier from "./pages/Cashier";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showLogin, setShowLogin] = useState(false);

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      setUser(res.data.user);
    } catch (error) {
      console.error(error);
      alert("Invalid login");
    }
  };

  if (!user) {
    if (!showLogin) {
      return (
        <PublicWebsite
          setShowLogin={setShowLogin}
        />
      );
    }

    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "500px",
            background: "rgba(10,10,10,0.85)",
            border: "1px solid #8b6b17",
            borderRadius: "15px",
            padding: "40px",
            backdropFilter: "blur(10px)",
            boxShadow:
              "0 0 30px rgba(212,175,55,0.2)",
          }}
        >
          <h1
            style={{
              color: "#d4af37",
              textAlign: "center",
              marginBottom: "10px",
              letterSpacing: "3px",
            }}
          >
            STEAKZ
          </h1>

          <h3
            style={{
              color: "#ffffff",
              textAlign: "center",
              marginBottom: "35px",
              fontWeight: "normal",
            }}
          >
            Staff Portal
          </h3>

          <input
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #333",
              background: "#111",
              color: "white",
              boxSizing: "border-box",
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "25px",
              borderRadius: "8px",
              border: "1px solid #333",
              background: "#111",
              color: "white",
              boxSizing: "border-box",
            }}
          />

          <button
            onClick={login}
            style={{
              width: "100%",
              padding: "15px",
              background: "#d4af37",
              color: "#000",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              marginBottom: "15px",
              boxShadow:
                "0 0 15px rgba(212,175,55,0.4)",
            }}
          >
            LOGIN
          </button>

          <button
            onClick={() => setShowLogin(false)}
            style={{
              width: "100%",
              padding: "15px",
              background: "transparent",
              border: "1px solid #d4af37",
              color: "#d4af37",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ← Return To Website
          </button>
        </div>
      </div>
    );
  }

  switch (user.role) {
    case "ADMIN":
      return <Admin />;

    case "HQ_MANAGER":
      return <HQ />;

    case "BRANCH_MANAGER":
      return <BranchManager />;

    case "WAITER":
      return <Waiter />;

    case "CHEF":
      return <Chef />;

    case "CASHIER":
      return <Cashier />;

    default:
      return (
        <div>
          <h1>{user.role}</h1>
          <p>Unknown role</p>
        </div>
      );
  }
}

export default App;