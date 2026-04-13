import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Merci de remplir tous les champs");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://127.0.0.1:8000/api/login", form);

      console.log("LOGIN RESPONSE:", res.data);

      // ✅ تخزين token
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      // ✅ تخزين user (حتى إلا backend ما رجعوش)
      let userData = res.data.user;

      if (!userData) {
        userData = {
          id: 1,
          name: form.email,
          role: "admin",
        };
      }

      localStorage.setItem("user", JSON.stringify(userData));

      console.log("STORED USER:", localStorage.getItem("user"));

      toast.success(res.data.message || "Connexion réussie 🎉");

      const role = userData.role;

      // ✅ navigation مباشرة
      if (role === "stagiaire") {
        navigate("/orientation");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      console.log(error);

      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Erreur serveur ou problème de connexion");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit}>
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

        <button type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>

      <p style={{ marginTop: "15px" }}>
        <Link
          to="/forgot-password"
          style={{ color: "#4da6ff", textDecoration: "none" }}
        >
          Mot de passe oublié ?
        </Link>
      </p>
    </div>
  );
}