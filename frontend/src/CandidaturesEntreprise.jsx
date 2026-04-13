import { useEffect, useState } from "react";
import axios from "axios";

export default function CandidaturesEntreprise() {
  const [candidatures, setCandidatures] = useState([]);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!user || !token) {
      setMessage("Utilisateur non connecté");
      return;
    }

    axios
      .get("http://127.0.0.1:8000/api/candidatures", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        const filtered = res.data.filter(
          (c) => c.stage?.entreprise === user.name
        );
        setCandidatures(filtered);
      })
      .catch((err) => {
        console.log(err);
        setMessage("Erreur lors du chargement des candidatures");
      });
  }, [user?.name, token]);

  const updateStatut = async (id, statut) => {
    const confirmAction = window.confirm(
      `Êtes-vous sûr de vouloir ${statut === "accepté" ? "accepter" : "refuser"} cette candidature ?`
    );

    if (!confirmAction) return;

    try {
      const res = await axios.put(
        `http://127.0.0.1:8000/api/candidatures/${id}`,
        { statut },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(res.data.message || "Statut mis à jour avec succès");

      setCandidatures(
        candidatures.map((c) =>
          c.id === id ? { ...c, statut } : c
        )
      );
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Erreur lors de la mise à jour");
    }
  };

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Candidatures reçues</h2>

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
        <p>Aucune candidature pour vos stages</p>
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
            <p>Stagiaire: {c.user?.name}</p>
            <p>Email: {c.user?.email}</p>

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
                  📄 Voir CV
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
                  📝 Voir lettre de motivation
                </a>
              </p>
            )}

            <div style={{ marginTop: "15px" }}>
              <button
                onClick={() => updateStatut(c.id, "accepté")}
                disabled={c.statut !== "en_attente"}
                style={{
                  padding: "8px 14px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: c.statut !== "en_attente" ? "not-allowed" : "pointer",
                  marginRight: "10px",
                  background: c.statut !== "en_attente" ? "gray" : "#4CAF50",
                  color: "white",
                }}
              >
                Accepter
              </button>

              <button
                onClick={() => updateStatut(c.id, "refusé")}
                disabled={c.statut !== "en_attente"}
                style={{
                  padding: "8px 14px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: c.statut !== "en_attente" ? "not-allowed" : "pointer",
                  background: c.statut !== "en_attente" ? "gray" : "#ff4d4d",
                  color: "white",
                }}
              >
                Refuser
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}