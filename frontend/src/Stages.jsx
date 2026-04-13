import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Stages() {
  const navigate = useNavigate();

  const [stages, setStages] = useState([]);
  const [candidatures, setCandidatures] = useState([]);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/stages")
      .then((res) => setStages(res.data))
      .catch((error) => {
        console.log(error);
        setMessage("Erreur lors du chargement des stages");
      });

    if (user && token) {
      axios
        .get(`http://127.0.0.1:8000/api/mes-candidatures/${user.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => setCandidatures(res.data))
        .catch((error) => console.log(error));
    }
  }, []);

  const aDejaPostule = (stageId) => {
    return candidatures.some((c) => c.stage_id === stageId);
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2 style={{ marginBottom: "20px" }}>Liste des stages</h2>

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

      {stages.length === 0 ? (
        <p>Aucun stage disponible</p>
      ) : (
        stages.map((stage) => (
          <div
            key={stage.id}
            style={{
              border: "1px solid #444",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "12px",
              background: "#1e1e1e",
              boxShadow: "0 0 10px rgba(0,0,0,0.4)",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>{stage.titre}</h3>
            <p>{stage.description}</p>
            <p style={{ opacity: 0.8 }}>
              Entreprise: {stage.entreprise}
            </p>

            {user?.role === "stagiaire" &&
              (aDejaPostule(stage.id) ? (
                <button
                  disabled
                  style={{
                    marginTop: "15px",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    border: "none",
                    background: "gray",
                    color: "white",
                    cursor: "not-allowed",
                  }}
                >
                  Déjà postulé
                </button>
              ) : (
                <button
                  onClick={() => navigate(`/postuler/${stage.id}`)}
                  style={{
                    marginTop: "15px",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    border: "none",
                    background: "#4CAF50",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Postuler
                </button>
              ))}
          </div>
        ))
      )}
    </div>
  );
}