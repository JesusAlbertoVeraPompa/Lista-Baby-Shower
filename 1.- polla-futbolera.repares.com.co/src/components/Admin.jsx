import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import Swal from "sweetalert2";
import { Save, Download, LogOut, Settings } from "lucide-react";

import { countryCodes } from "../data/countryCodes";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const Admin = ({ onLogout }) => {
  const [matches, setMatches] = useState([]);
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);

  const getFlagUrl = (countryName) => {
    const code = countryCodes[countryName];
    if (!code)
      return `https://placehold.co/80x60?text=${countryName.substring(0, 2)}`;
    return `https://flagcdn.com/w160/${code.toLowerCase()}.png`;
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/get_matches.php`);
      if (response.data.success) {
        setMatches(response.data.matches);

        const currentResults = {};
        response.data.matches.forEach((m) => {
          if (m.resultado) {
            currentResults[m.id] = m.resultado;
          }
        });
        setResults(currentResults);
      }
    } catch (err) {
      console.error("Error fetching matches:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al cargar partidos.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResultChange = (matchId, value) => {
    setResults((prev) => ({
      ...prev,
      [matchId]: value,
    }));
  };

  const saveResults = async () => {
    try {
      const response = await axios.post(`${API_URL}/update_results.php`, {
        results: results,
      });

      if (response.data.success) {
        Swal.fire({
          icon: "success",
          title: "Actualizado",
          text: "Resultados oficiales guardados correctamente.",
          confirmButtonColor: "#2e7d32",
        });
        fetchMatches();
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: response.data.message,
        });
      }
    } catch (err) {
      console.error("Error saving results:", err);
      Swal.fire({ icon: "error", title: "Error", text: "Error de conexión." });
    }
  };

  const exportAllResults = async () => {
    try {
      const response = await axios.get(`${API_URL}/get_admin_report.php`);
      if (response.data.success && response.data.reporte) {
        const sortedData = [...response.data.reporte].sort(
          (a, b) => b.puntos_total - a.puntos_total,
        );
        const data = sortedData.map((item) => ({
          "Cédula/NIT": item.cedula,
          Nombre: item.nombre,
          Tipo: item.tipo || "N/A",
          "Puntos Totales": item.puntos_total,
        }));

        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Consolidado Puntos");
        XLSX.writeFile(wb, "Consolidado_Polla_Repares.xlsx");
      }
    } catch (err) {
      console.error("Error exporting:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al generar el reporte.",
      });
    }
  };

  const getMatchStatus = (dateStr) => {
    const matchDate = new Date(dateStr);
    const now = new Date();
    const diffHours = (matchDate - now) / (1000 * 60 * 60);
    if (diffHours > 0) return "upcoming";
    if (diffHours <= 0 && diffHours >= -2) return "live";
    return "finished";
  };

  if (loading)
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <div className="loading-text">Cargando Panel de Control...</div>
      </div>
    );

  return (
    <div className="dashboard admin-version">
      <div className="dashboard-header">
        <div>
          <label className="user-label text-sm" style={{ background: "#1a1a1a" }}>
            PANEL DE ADMINISTRACIÓN
          </label>
          <h2 style={{fontWeight: 'bold', margin: 0, color: "var(--text-dark)" }}>
            JESÚS VERA POMPA
          </h2>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={exportAllResults}
            className="export-btn"
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "5px",
              gap: "8px",
              background: "#2e7d32",
            }}
          >
            <Download size={18} /> EXPORTAR CONSOLIDADO
          </button>
          <button
            onClick={onLogout}
            className="logout-btn"
            style={{
              padding: "0.5rem 1rem",
              background: "#d34242",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            SALIR
          </button>
        </div>
      </div>

      <div className="matches-grid">
        {matches.map((match) => {
          const status = getMatchStatus(match.fecha_partido);
          const currentResult = results[match.id];

          return (
            <div
              key={match.id}
              className={`match-card status-${status} admin-card`}
            >
              <div
                className="match-status-bar"
                style={{ background: status === "finished" ? "#1a1a1a" : "" }}
              ></div>

              <div className="match-header">
                <span className="group-badge">{match.grupo}</span>
                <div className="match-timing">
                  <div
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: "800",
                      color: "var(--accent-color)",
                    }}
                  >
                    {new Date(match.fecha_partido)
                      .toLocaleDateString("es-ES", {
                        weekday: "long",
                        day: "2-digit",
                        month: "long",
                      })
                      .toUpperCase()}
                  </div>
                  <div
                    style={{
                      fontSize: "0.9rem",
                      opacity: 1,
                      fontWeight: "bold",
                      marginTop: "2px",
                      color: "#fff",
                    }}
                  >
                    {new Date(match.fecha_partido)
                      .toLocaleTimeString("es-ES", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })
                      .toUpperCase()}
                  </div>
                </div>
              </div>

              <div
                className="teams-container"
                style={{ margin: "1rem 0", justifyContent: "center" }}
              >
                <div
                  className="team"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <img
                    src={getFlagUrl(match.equipo_a)}
                    alt={match.equipo_a}
                    className="flag-img"
                  />
                  <span
                    className="team-name"
                    style={{ fontSize: "0.8rem", marginTop: "5px" }}
                  >
                    {match.equipo_a}
                  </span>
                </div>
                <div className="vs-label">VS</div>
                <div
                  className="team"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <img
                    src={getFlagUrl(match.equipo_b)}
                    alt={match.equipo_b}
                    className="flag-img"
                  />
                  <span
                    className="team-name"
                    style={{ fontSize: "0.8rem", marginTop: "5px" }}
                  >
                    {match.equipo_b}
                  </span>
                </div>
              </div>

              <div
                className="admin-selection-area"
                style={{ borderTop: "1px solid #eee", paddingTop: "10px" }}
              >
                <label
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: "bold",
                    display: "block",
                    marginBottom: "5px",
                    color: "#666",
                  }}
                >
                  RESULTADO OFICIAL:
                </label>
                <select
                  className="admin-select"
                  value={currentResult || ""}
                  onChange={(e) => handleResultChange(match.id, e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "5px",
                    border: "2px solid",
                    borderColor: currentResult
                      ? "var(--primary-color)"
                      : "#ddd",
                    fontSize: "0.85rem",
                    fontWeight: "800",
                    cursor: "pointer",
                    background: currentResult ? "#000000" : "#000000",
                    color: "var(--text-dark)",
                    outline: "none",
                    transition: "all 0.2s ease",
                    appearance: "none",
                    backgroundImage:
                      'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")',
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 10px top 50%",
                    backgroundSize: "12px auto",
                  }}
                >
                  <option value="" style={{ fontWeight: "normal" }}>
                    --- SELECCIONAR ---
                  </option>
                  <option value="A" style={{ background: "#000000" }}>
                    {match.equipo_a.toUpperCase()}
                  </option>
                  <option value="Draw" style={{ background: "#000000" }}>
                    EMPATE
                  </option>
                  <option value="B" style={{ background: "#000000" }}>
                    {match.equipo_b.toUpperCase()}
                  </option>
                </select>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="actions-bar admin-actions"
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "3rem",
          padding: "2rem",
          borderRadius: "5px",
          boxShadow: "0 -10px 25px rgba(0,0,0,0.05)",
          backdropFilter: "blur(5px)",
          position: "sticky",
          bottom: "20px",
          zIndex: 100,
        }}
      >
        <button
          onClick={saveResults}
          className="save-btn"
          style={{
            background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)",
            color: "white",
            padding: "1rem 3rem",
            fontSize: "1.2rem",
            fontWeight: "900",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            boxShadow: "0 10px 25px rgba(27, 94, 32, 0.4)",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.transform = "translateY(-3px) scale(1.02)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.transform = "translateY(0) scale(1)")
          }
        >
          <Save size={24} /> GUARDAR RESULTADOS OFICIALES
        </button>
      </div>
    </div>
  );
};

export default Admin;
