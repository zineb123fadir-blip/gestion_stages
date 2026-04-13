import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"; // ✅ زدنا هادي

export default function Register() {
  const navigate = useNavigate(); // ✅ مهم

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "stagiaire",
    filiere: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updatedForm = { ...prev, [name]: value };

      if (name === "role" && value !== "stagiaire") {
        updatedForm.filiere = "";
      }

      return updatedForm;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("Merci de remplir tous les champs");
      return;
    }

    if (form.role === "stagiaire" && !form.filiere) {
      toast.error("Merci d'ajouter votre filière");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/api/register",
        form
      );

      toast.success(res.data.message || "Inscription réussie 🎉");

      // 🔥 هنا الإضافة المهمة
      setTimeout(() => {
        navigate("/login");
      }, 1000); // باش يشوف message شوية

      setForm({
        name: "",
        email: "",
        password: "",
        role: "stagiaire",
        filiere: "",
      });

    } catch (error) {
      console.log(error);

      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Erreur lors de l'inscription");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>Inscription</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
        />
        <br /><br />

        <select name="role" value={form.role} onChange={handleChange}>
          <option value="stagiaire">Stagiaire</option>
          <option value="entreprise">Entreprise</option>
          <option value="admin">Admin</option>
        </select>
        <br /><br />

        {form.role === "stagiaire" && (
          <>
            <input
              type="text"
              name="filiere"
              placeholder="Filière"
              value={form.filiere}
              onChange={handleChange}
            />
            <br /><br />
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Inscription..." : "S'inscrire"}
        </button>
      </form>
    </div>
  );
}