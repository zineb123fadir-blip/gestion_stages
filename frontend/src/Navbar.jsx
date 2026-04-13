import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    if (token && user?.role === "stagiaire") {
      axios
        .get(`http://127.0.0.1:8000/api/mes-candidatures/${user.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          const count = res.data.filter(
            (c) => c.statut === "accepté" || c.statut === "refusé"
          ).length;
          setNotifCount(count);
        })
        .catch((error) => console.log(error));
    }
  }, [token, user?.id, user?.role]);

  const handleLogout = async () => {
    try {
      if (token) {
        await axios.post(
          "http://127.0.0.1:8000/api/logout",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 25px",
        background: "#111",
        color: "white",
        borderBottom: "1px solid #333",
      }}
    >
      <div>
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "20px",
          }}
        >
          Plateforme d’Orientation
        </Link>
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {!token && (
          <>
            <Link to="/" style={linkStyle}>Accueil</Link>
            <Link to="/login" style={linkStyle}>Se connecter</Link>
            <Link to="/register" style={linkStyle}>S'inscrire</Link>
          </>
        )}

        {token && user?.role === "stagiaire" && (
          <>
            <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
            <Link to="/profile" style={linkStyle}>Profile</Link>
            <Link to="/stages" style={linkStyle}>Stages</Link>
            <Link to="/mes-candidatures" style={linkStyle}>
              Mes candidatures
            </Link>

            <Link to="/mes-candidatures" style={notifStyle}>
              🔔 {notifCount}
            </Link>

            <button onClick={handleLogout} style={buttonStyle}>
              Logout
            </button>
          </>
        )}

        {token && user?.role === "entreprise" && (
          <>
            <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
            <Link to="/profile" style={linkStyle}>Profile</Link>
            <Link to="/add-stage" style={linkStyle}>Ajouter stage</Link>
            <Link to="/candidatures" style={linkStyle}>Candidatures</Link>
            <button onClick={handleLogout} style={buttonStyle}>
              Logout
            </button>
          </>
        )}

        {token && user?.role === "admin" && (
          <>
            <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
            <Link to="/profile" style={linkStyle}>Profile</Link>
            <button onClick={handleLogout} style={buttonStyle}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px",
};

const notifStyle = {
  color: "#ffd54f",
  textDecoration: "none",
  fontSize: "18px",
  fontWeight: "bold",
};

const buttonStyle = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  background: "#dc3545",
  color: "white",
};