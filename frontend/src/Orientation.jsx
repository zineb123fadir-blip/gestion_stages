import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Orientation() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "stagiaire") {
      navigate("/dashboard");
    }
  }, []);

  return (
    <div style={{ color: "white", padding: "40px", textAlign: "center" }}>
      <h1>Bienvenue 👋</h1>

      <h2>Qu’est-ce qu’un stage ?</h2>
      <p>
        Le stage est une expérience professionnelle qui permet à l’étudiant
        d’appliquer ses connaissances dans un environnement réel.
      </p>

      <button onClick={() => navigate("/dashboard")}>
        Commencer
      </button>
    </div>
  );
}