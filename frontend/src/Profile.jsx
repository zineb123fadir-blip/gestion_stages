import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Profile() {
  const userData = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(userData);

  const [form, setForm] = useState({
    name: userData?.name || "",
    email: userData?.email || "",
  });

  const [loading, setLoading] = useState(false);

  const [stats, setStats] = useState({
    stages: 0,
    candidatures: 0,
  });

  useEffect(() => {
    if (!user || !token) return;

    if (user.role === "stagiaire") {
      axios
        .get(`http://127.0.0.1:8000/api/mes-candidatures/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setStats({ candidatures: res.data.length });
        });
    }

    if (user.role === "entreprise") {
      axios
        .get("http://127.0.0.1:8000/api/candidatures", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const myCandidatures = res.data.filter(
            (c) => c.stage?.entreprise === user.name
          );

          setStats((prev) => ({
            ...prev,
            candidatures: myCandidatures.length,
          }));
        });

      axios
        .get("http://127.0.0.1:8000/api/stages")
        .then((res) => {
          const myStages = res.data.filter(
            (s) => s.entreprise === user.name
          );

          setStats((prev) => ({
            ...prev,
            stages: myStages.length,
          }));
        });
    }
  }, [user, token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      toast.error("Merci de remplir tous les champs");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.put(
        "http://127.0.0.1:8000/api/profile",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.message);

      // تحديث localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Erreur");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "white" }}>
        <h2>Utilisateur non connecté</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <div
        style={{
          background: "#1e1e1e",
          border: "1px solid #444",
          borderRadius: "16px",
          padding: "30px",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "25px" }}>
          Profile
        </h1>

        {/* 🧾 Infos */}
        <div style={{ marginBottom: "30px" }}>
          <p><strong>Nom :</strong> {user.name}</p>
          <p><strong>Email :</strong> {user.email}</p>
          <p><strong>Role :</strong> {user.role}</p>

          {user.role === "stagiaire" && (
            <p><strong>Candidatures :</strong> {stats.candidatures}</p>
          )}

          {user.role === "entreprise" && (
            <>
              <p><strong>Stages :</strong> {stats.stages}</p>
              <p><strong>Candidatures :</strong> {stats.candidatures}</p>
            </>
          )}
        </div>

        {/* ✏️ Edit Profile */}
        <form onSubmit={handleUpdate}>
          <h3>Modifier profil</h3>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nom"
          />
          <br /><br />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <br /><br />

          <button type="submit" disabled={loading}>
            {loading ? "Modification..." : "Modifier"}
          </button>
        </form>
      </div>
    </div>
  );
}