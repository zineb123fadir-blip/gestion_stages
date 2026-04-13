import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Dashboard() {
const [user, setUser] = useState(
  JSON.parse(localStorage.getItem("user") || "null")
);  
useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, []);
const token = localStorage.getItem("token");

  const [stats, setStats] = useState({
    stages: 0,
    candidatures: 0,
    users: 0,
  });

  const [users, setUsers] = useState([]);
  const [stages, setStages] = useState([]);
  const [candidatures, setCandidatures] = useState([]);

  const [userSearch, setUserSearch] = useState("");
  const [stageSearch, setStageSearch] = useState("");
  const [candidatureSearch, setCandidatureSearch] = useState("");

  const [userPage, setUserPage] = useState(1);
  const [stagePage, setStagePage] = useState(1);
  const [candidaturePage, setCandidaturePage] = useState(1);

  const usersPerPage = 5;
  const stagesPerPage = 5;
  const candidaturesPerPage = 5;

  useEffect(() => {
    if (!user || !token) return;

    if (user.role === "stagiaire") {
      axios
        .get(`http://127.0.0.1:8000/api/mes-candidatures/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setStats({
            stages: 0,
            candidatures: res.data.length,
            users: 0,
          });
        })
        .catch(console.log);
    }

    if (user.role === "entreprise") {
      axios
        .get("http://127.0.0.1:8000/api/candidatures", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const myCandidatures = res.data.filter(
            (c) =>
  c.stage?.entreprise?.toLowerCase().trim() ===
  user.name?.toLowerCase().trim()
          );

          setStats((prev) => ({
            ...prev,
            candidatures: myCandidatures.length,
          }));
        })
        .catch(console.log);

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
        })
        .catch(console.log);
    }

    if (user.role === "admin") {
      axios
        .get("http://127.0.0.1:8000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setUsers(res.data);
          setStats((prev) => ({
            ...prev,
            users: res.data.length,
          }));
        })
        .catch(() => toast.error("Erreur lors du chargement des utilisateurs"));

      axios
        .get("http://127.0.0.1:8000/api/admin/stages", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setStages(res.data);
          setStats((prev) => ({
            ...prev,
            stages: res.data.length,
          }));
        })
        .catch(() => toast.error("Erreur lors du chargement des stages"));

      axios
        .get("http://127.0.0.1:8000/api/admin/candidatures", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setCandidatures(res.data);
          setStats((prev) => ({
            ...prev,
            candidatures: res.data.length,
          }));
        })
        .catch(() => toast.error("Erreur lors du chargement des candidatures"));
    }
  }, [user, token]);

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const updatedUsers = users.filter((u) => u.id !== id);
      setUsers(updatedUsers);
      setStats((prev) => ({
        ...prev,
        users: updatedUsers.length,
      }));

      toast.success("Utilisateur supprimé");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Erreur suppression utilisateur"
      );
    }
  };

  const handleDeleteStage = async (id) => {
    if (!window.confirm("Supprimer ce stage ?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/admin/stages/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const updatedStages = stages.filter((s) => s.id !== id);
      setStages(updatedStages);
      setStats((prev) => ({
        ...prev,
        stages: updatedStages.length,
      }));

      toast.success("Stage supprimé");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Erreur suppression stage"
      );
    }
  };

  const filteredUsers = useMemo(() => {
    const q = userSearch.toLowerCase().trim();
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.role?.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const filteredStages = useMemo(() => {
    const q = stageSearch.toLowerCase().trim();
    return stages.filter(
      (s) =>
        s.titre?.toLowerCase().includes(q) ||
        s.entreprise?.toLowerCase().includes(q)
    );
  }, [stages, stageSearch]);

  const filteredCandidatures = useMemo(() => {
    const q = candidatureSearch.toLowerCase().trim();
    return candidatures.filter(
      (c) =>
        c.user?.name?.toLowerCase().includes(q) ||
        c.stage?.titre?.toLowerCase().includes(q) ||
        c.statut?.toLowerCase().includes(q)
    );
  }, [candidatures, candidatureSearch]);

  const totalUserPages = Math.ceil(filteredUsers.length / usersPerPage);
  const totalStagePages = Math.ceil(filteredStages.length / stagesPerPage);
  const totalCandidaturePages = Math.ceil(
    filteredCandidatures.length / candidaturesPerPage
  );

  const paginatedUsers = filteredUsers.slice(
    (userPage - 1) * usersPerPage,
    userPage * usersPerPage
  );

  const paginatedStages = filteredStages.slice(
    (stagePage - 1) * stagesPerPage,
    stagePage * stagesPerPage
  );

  const paginatedCandidatures = filteredCandidatures.slice(
    (candidaturePage - 1) * candidaturesPerPage,
    candidaturePage * candidaturesPerPage
  );

  const getRoleBadgeStyle = (role) => {
    if (role === "admin") {
      return {
        background: "#dc3545",
        color: "white",
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "bold",
        display: "inline-block",
      };
    }

    if (role === "stagiaire") {
      return {
        background: "#0d6efd",
        color: "white",
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "bold",
        display: "inline-block",
      };
    }

    return {
      background: "#198754",
      color: "white",
      padding: "6px 12px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: "bold",
      display: "inline-block",
    };
  };

  const getStatusBadgeStyle = (statut) => {
    if (statut === "accepté" || statut === "acceptee" || statut === "acceptée") {
      return {
        background: "#198754",
        color: "white",
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "bold",
        display: "inline-block",
      };
    }

    if (statut === "refusé" || statut === "refusee" || statut === "refusée") {
      return {
        background: "#dc3545",
        color: "white",
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "bold",
        display: "inline-block",
      };
    }

    return {
      background: "#f59e0b",
      color: "white",
      padding: "6px 12px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: "bold",
      display: "inline-block",
    };
  };

  if (!user) {
    return (
      <div style={{ color: "white", padding: "40px", textAlign: "center" }}>
        <h2>دير login</h2>
      </div>
    );
  }

  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0f172a, #111827)",
    padding: "40px 20px",
    color: "white",
  };

  const wrapperStyle = {
    maxWidth: "1150px",
    margin: "0 auto",
  };

  const cardStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
    backdropFilter: "blur(6px)",
    marginBottom: "24px",
  };

  const profileCardStyle = {
    ...cardStyle,
    textAlign: "center",
  };

  const statBox = {
    background:
      "linear-gradient(135deg, rgba(59,130,246,0.18), rgba(30,41,59,0.6))",
    border: "1px solid rgba(255,255,255,0.08)",
    padding: "18px 22px",
    borderRadius: "16px",
    minWidth: "220px",
    textAlign: "center",
    boxShadow: "0 4px 18px rgba(0,0,0,0.2)",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    color: "white",
    outline: "none",
    marginBottom: "18px",
  };

  const tableContainer = {
    overflowX: "auto",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.08)",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    color: "white",
    background: "rgba(255,255,255,0.03)",
  };

  const thStyle = {
    padding: "14px",
    textAlign: "left",
    background: "rgba(255,255,255,0.08)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    fontSize: "14px",
  };

  const tdStyle = {
    padding: "14px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    fontSize: "14px",
  };

  const deleteBtn = {
    background: "#dc3545",
    color: "white",
    border: "none",
    padding: "9px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const paginationBtn = {
    background: "rgba(255,255,255,0.08)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "9px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    margin: "0 6px",
  };

  return (
    <div style={pageStyle}>
      <div style={wrapperStyle}>
        <div style={profileCardStyle}>
          <h1 style={{ marginBottom: "12px", fontSize: "32px" }}>Dashboard</h1>
          <h2 style={{ marginBottom: "12px" }}>Bienvenue {user.name}</h2>
          <p>
            Email: <strong>{user.email}</strong>
          </p>
          <p>
            Rôle: <strong>{user.role}</strong>
          </p>
          {user.role === "stagiaire" && user.filiere && (
            <p>
              Filière: <strong>{user.filiere}</strong>
            </p>
          )}
        </div>

        {user.role === "stagiaire" && (
          <div style={cardStyle}>
            <h3>Espace Stagiaire</h3>
            <p>Vous pouvez consulter les stages et gérer vos candidatures.</p>
            <p style={{ fontWeight: "bold", marginTop: "15px" }}>
              📄 Nombre de candidatures: {stats.candidatures}
            </p>
          </div>
        )}

        {user.role === "entreprise" && (
          <div style={cardStyle}>
            <h3>Espace Entreprise</h3>
            <p>Vous pouvez ajouter des stages et voir les candidatures.</p>
            <p style={{ fontWeight: "bold", marginTop: "15px" }}>
              📦 Nombre de stages publiés: {stats.stages}
            </p>
            <p style={{ fontWeight: "bold", marginTop: "10px" }}>
              📄 Nombre de candidatures reçues: {stats.candidatures}
            </p>
          </div>
        )}

        {user.role === "admin" && (
          <>
            <div style={cardStyle}>
              <h3 style={{ textAlign: "center", marginBottom: "8px" }}>
                Espace Admin
              </h3>
              <p
                style={{
                  textAlign: "center",
                  marginBottom: "22px",
                  color: "#d1d5db",
                }}
              >
                Gestion des utilisateurs, des stages et des candidatures
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <div style={statBox}>
                  <div>👥 Total utilisateurs</div>
                  <div
                    style={{
                      fontSize: "28px",
                      fontWeight: "bold",
                      marginTop: "10px",
                    }}
                  >
                    {stats.users}
                  </div>
                </div>

                <div style={statBox}>
                  <div>📦 Total stages</div>
                  <div
                    style={{
                      fontSize: "28px",
                      fontWeight: "bold",
                      marginTop: "10px",
                    }}
                  >
                    {stats.stages}
                  </div>
                </div>

                <div style={statBox}>
                  <div>📄 Total candidatures</div>
                  <div
                    style={{
                      fontSize: "28px",
                      fontWeight: "bold",
                      marginTop: "10px",
                    }}
                  >
                    {stats.candidatures}
                  </div>
                </div>
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginBottom: "14px" }}>Liste des utilisateurs</h3>

              <input
                type="text"
                placeholder="Rechercher par nom, email ou role..."
                value={userSearch}
                onChange={(e) => {
                  setUserSearch(e.target.value);
                  setUserPage(1);
                }}
                style={inputStyle}
              />

              <div style={tableContainer}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={thStyle}>ID</th>
                      <th style={thStyle}>Nom</th>
                      <th style={thStyle}>Email</th>
                      <th style={thStyle}>Role</th>
                      <th style={thStyle}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.length > 0 ? (
                      paginatedUsers.map((u) => (
                        <tr key={u.id}>
                          <td style={tdStyle}>{u.id}</td>
                          <td style={tdStyle}>{u.name}</td>
                          <td style={tdStyle}>{u.email}</td>
                          <td style={tdStyle}>
                            <span style={getRoleBadgeStyle(u.role)}>
                              {u.role}
                            </span>
                          </td>
                          <td style={tdStyle}>
                            {u.id === user.id ? (
                              <span style={{ color: "#9ca3af" }}>
                                Votre compte
                              </span>
                            ) : (
                              <button
                                onClick={() => handleDeleteUser(u.id)}
                                style={deleteBtn}
                              >
                                Supprimer
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="5"
                          style={{ ...tdStyle, textAlign: "center" }}
                        >
                          Aucun utilisateur trouvé
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalUserPages > 1 && (
                <div style={{ marginTop: "18px", textAlign: "center" }}>
                  <button
                    style={paginationBtn}
                    disabled={userPage === 1}
                    onClick={() => setUserPage(userPage - 1)}
                  >
                    Précédent
                  </button>

                  <span style={{ margin: "0 10px" }}>
                    Page {userPage} / {totalUserPages}
                  </span>

                  <button
                    style={paginationBtn}
                    disabled={userPage === totalUserPages}
                    onClick={() => setUserPage(userPage + 1)}
                  >
                    Suivant
                  </button>
                </div>
              )}
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginBottom: "14px" }}>Liste des stages</h3>

              <input
                type="text"
                placeholder="Rechercher par titre ou entreprise..."
                value={stageSearch}
                onChange={(e) => {
                  setStageSearch(e.target.value);
                  setStagePage(1);
                }}
                style={inputStyle}
              />

              <div style={tableContainer}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={thStyle}>ID</th>
                      <th style={thStyle}>Titre</th>
                      <th style={thStyle}>Entreprise</th>
                      <th style={thStyle}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedStages.length > 0 ? (
                      paginatedStages.map((s) => (
                        <tr key={s.id}>
                          <td style={tdStyle}>{s.id}</td>
                          <td style={tdStyle}>{s.titre}</td>
                          <td style={tdStyle}>{s.entreprise}</td>
                          <td style={tdStyle}>
                            <button
                              onClick={() => handleDeleteStage(s.id)}
                              style={deleteBtn}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          style={{ ...tdStyle, textAlign: "center" }}
                        >
                          Aucun stage trouvé
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalStagePages > 1 && (
                <div style={{ marginTop: "18px", textAlign: "center" }}>
                  <button
                    style={paginationBtn}
                    disabled={stagePage === 1}
                    onClick={() => setStagePage(stagePage - 1)}
                  >
                    Précédent
                  </button>

                  <span style={{ margin: "0 10px" }}>
                    Page {stagePage} / {totalStagePages}
                  </span>

                  <button
                    style={paginationBtn}
                    disabled={stagePage === totalStagePages}
                    onClick={() => setStagePage(stagePage + 1)}
                  >
                    Suivant
                  </button>
                </div>
              )}
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginBottom: "14px" }}>Liste des candidatures</h3>

              <input
                type="text"
                placeholder="Rechercher par utilisateur, stage ou statut..."
                value={candidatureSearch}
                onChange={(e) => {
                  setCandidatureSearch(e.target.value);
                  setCandidaturePage(1);
                }}
                style={inputStyle}
              />

              <div style={tableContainer}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={thStyle}>ID</th>
                      <th style={thStyle}>Utilisateur</th>
                      <th style={thStyle}>Stage</th>
                      <th style={thStyle}>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedCandidatures.length > 0 ? (
                      paginatedCandidatures.map((c) => (
                        <tr key={c.id}>
                          <td style={tdStyle}>{c.id}</td>
                          <td style={tdStyle}>{c.user?.name || "-"}</td>
                          <td style={tdStyle}>{c.stage?.titre || "-"}</td>
                          <td style={tdStyle}>
                            <span style={getStatusBadgeStyle(c.statut)}>
                              {c.statut || "en_attente"}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="4"
                          style={{ ...tdStyle, textAlign: "center" }}
                        >
                          Aucune candidature trouvée
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalCandidaturePages > 1 && (
                <div style={{ marginTop: "18px", textAlign: "center" }}>
                  <button
                    style={paginationBtn}
                    disabled={candidaturePage === 1}
                    onClick={() => setCandidaturePage(candidaturePage - 1)}
                  >
                    Précédent
                  </button>

                  <span style={{ margin: "0 10px" }}>
                    Page {candidaturePage} / {totalCandidaturePages}
                  </span>

                  <button
                    style={paginationBtn}
                    disabled={candidaturePage === totalCandidaturePages}
                    onClick={() => setCandidaturePage(candidaturePage + 1)}
                  >
                    Suivant
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}