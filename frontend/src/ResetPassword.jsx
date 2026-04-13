import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const [form, setForm] = useState({
    password: "",
    password_confirmation: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.password || !form.password_confirmation) {
      toast.error("Merci de remplir tous les champs");
      return;
    }

    if (form.password !== form.password_confirmation) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    if (!token || !email) {
      toast.error("Lien de réinitialisation invalide");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://127.0.0.1:8000/api/reset-password", {
        token,
        email,
        password: form.password,
        password_confirmation: form.password_confirmation,
      });

      toast.success(res.data.message || "Mot de passe réinitialisé");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Erreur lors de la réinitialisation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center", color: "white" }}>
      <h2>Réinitialiser le mot de passe</h2>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="password"
          name="password"
          placeholder="Nouveau mot de passe"
          value={form.password}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          name="password_confirmation"
          placeholder="Confirmer le mot de passe"
          value={form.password_confirmation}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Envoi..." : "Réinitialiser"}
        </button>
      </form>
    </div>
  );
}
