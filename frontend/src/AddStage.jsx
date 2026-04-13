import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function AddStage() {
  const user = JSON.parse(localStorage.getItem("user") || "null") || {};
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    titre: "",
    description: "",
    entreprise: user.name || "",
    date_debut: "",
    date_fin: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.titre || !form.description || !form.date_debut || !form.date_fin) {
      toast.error("Merci de remplir tous les champs");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/api/entreprise/stages",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.message || "Stage ajouté avec succès");

      setForm({
        titre: "",
        description: "",
        entreprise: user.name || "",
        date_debut: "",
        date_fin: "",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error) {
      console.log(error);

      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Erreur lors de l'ajout du stage");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h2>Ajouter Stage</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="titre"
          placeholder="Titre"
          value={form.titre}
          onChange={handleChange}
        />
        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="date"
          name="date_debut"
          value={form.date_debut}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="date"
          name="date_fin"
          value={form.date_fin}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Ajout..." : "Ajouter"}
        </button>
      </form>
    </div>
  );
}