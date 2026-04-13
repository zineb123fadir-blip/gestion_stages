import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function PostulerStage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [cv, setCv] = useState(null);
  const [lettre, setLettre] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cv) {
      toast.error("Merci d'ajouter votre CV");
      return;
    }

    if (!lettre) {
      toast.error("Merci d'ajouter votre lettre de motivation");
      return;
    }

    const formData = new FormData();
    formData.append("stage_id", id);
    formData.append("cv", cv);
    formData.append("lettre_motivation", lettre);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/api/candidatures",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success(res.data.message || "Candidature envoyée avec succès");

      setTimeout(() => {
        navigate("/mes-candidatures");
      }, 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors de l'envoi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ color: "white", padding: "20px", textAlign: "center" }}>
      <h2>Postuler au stage</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label>CV :</label>
          <br />
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setCv(e.target.files[0])}
          />
          {cv && <p style={{ marginTop: "8px" }}>📄 {cv.name}</p>}
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Lettre de motivation :</label>
          <br />
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setLettre(e.target.files[0])}
          />
          {lettre && <p style={{ marginTop: "8px" }}>📝 {lettre.name}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 20px",
            borderRadius: "5px",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Envoi..." : "Envoyer candidature"}
        </button>
      </form>
    </div>
  );
}