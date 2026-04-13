import { useEffect, useState } from "react";
import axios from "axios";

export default function MesCandidatures() {
  const [candidatures, setCandidatures] = useState([]);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!user.id || !token) {
      setMessage("Utilisateur non connecté");
      return;
    }

    axios
      .get(`http://127.0.0.1:8000/api/mes-candidatures/${user.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setCandidatures(res.data);
      })
      .catch((err) => {
        console.log(err);
        setMessage("Erreur lors du chargement des candidatures");
      });
  }, [user.id, token]);

  // 🔔 حساب notifications
  const acceptedCount = candidatures.filter(
    (c) => c.statut === "accepté"
  ).length;

  const refusedCount = candidatures.filter(
    (c) => c.statut === "refusé"
  ).length;

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Mes candidatures</h2>

      {/* 🔔 Notifications */}
      {acceptedCount > 0 && (
        <div
          style={{
            background: "#1e7e34",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
        >
          ✅ Vous avez {acceptedCount} candidature(s) acceptée(s)
        </div>
      )}

      {refusedCount > 0 && (
        <div
          style={{
            background: "#a71d2a",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
        >
          ❌ {refusedCount} candidature(s) refusée(s)
        </div>
      )}

      {message && (
        <p
          style={{
            marginBottom: "20px",
            color: message.toLowerCase().includes("erreur") ? "#ff6b6b" : "#4CAF50",
            fontWeight: "bold",
          }}
        >
          {message}
        </p>
      )}

      {candidatures.length === 0 ? (
        <p>Aucune candidature</p>
      ) : (
        candidatures.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #444",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "12px",
              background: "#1e1e1e",
              boxShadow: "0 0 10px rgba(0,0,0,0.4)",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>{c.stage?.titre}</h3>
            <p>Description: {c.stage?.description}</p>
            <p>Entreprise: {c.stage?.entreprise}</p>

            <p
              style={{
                fontWeight: "bold",
                color:
                  c.statut === "accepté"
                    ? "#4CAF50"
                    : c.statut === "refusé"
                    ? "#ff4d4d"
                    : "#f0ad4e",
              }}
            >
              Statut:{" "}
              {c.statut === "en_attente" && "⏳ En attente"}
              {c.statut === "accepté" && "✅ Acceptée"}
              {c.statut === "refusé" && "❌ Refusée"}
            </p>

            {c.cv && (
              <p>
                <a
                  href={`http://127.0.0.1:8000/storage/${c.cv}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#4da6ff", fontWeight: "bold" }}
                >
                  📄 Voir mon CV
                </a>
              </p>
            )}

            {c.lettre_motivation && (
              <p>
                <a
                  href={`http://127.0.0.1:8000/storage/${c.lettre_motivation}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#4da6ff", fontWeight: "bold" }}
                >
                  📝 Voir ma lettre de motivation
                </a>
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}