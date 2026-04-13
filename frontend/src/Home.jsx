import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        color: "white",
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <div
        style={{
          background: "#03075e",
          border: "1px solid #2c48af",
          borderRadius: "16px",
          padding: "40px",
          maxWidth: "700px",
          margin: "0 auto",
          boxShadow: "0 0 10px rgba(60, 65, 232, 0.4)",
        }}
      >
        <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
          Plateforme d’Orientation des Stages
        </h1>

        <p style={{ opacity: 0.8, marginBottom: "30px" }}>
          Trouvez votre stage, postulez facilement et suivez vos candidatures en temps réel.
        </p>

        <div>
          <Link to="/login">
            <button
              style={{
                marginRight: "15px",
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                background: "#4CAF50",
                color: "white",
                cursor: "pointer",
              }}
            >
              Se connecter
            </button>
          </Link>

          <Link to="/register">
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                background: "#007bff",
                color: "white",
                cursor: "pointer",
              }}
            >
              S'inscrire
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}