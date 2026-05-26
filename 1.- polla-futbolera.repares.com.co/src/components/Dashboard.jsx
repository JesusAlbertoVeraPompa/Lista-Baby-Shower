import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import axios from "axios";
import Swal from "sweetalert2";
import { Save, Download, Trophy, Clock, PlayCircle } from "lucide-react";

import { countryCodes } from "../data/countryCodes";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const Dashboard = ({ user, onLogout }) => {
  const [matches, setMatches] = useState([]);
  const [predictions, setPredictions] = useState({});
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [totalPoints, setTotalPoints] = useState(0);

  const getFlagUrl = (countryName) => {
    const code = countryCodes[countryName];
    if (!code)
      return `https://placehold.co/80x60?text=${countryName.substring(0, 2)}`;
    return `https://flagcdn.com/w160/${code.toLowerCase()}.png`;
  };

  useEffect(() => {
    fetchData();
  }, [user.id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/get_matches.php?cliente_id=${user.id}`,
      );
      if (response.data.success) {
        // Mapear datos de la base de datos (nombres en español) a los nombres usados en el componente
        const mappedMatches = response.data.matches.map((m) => ({
          id: m.id,
          date: m.fecha_partido,
          teamA: m.equipo_a,
          teamB: m.equipo_b,
          group: m.grupo,
          status: m.estado,
          result: m.resultado,
        }));
        setMatches(mappedMatches);
        const userPreds = response.data.predictions || {};
        setPredictions(userPreds);

        // Calcular puntos totales (10 por acierto)
        let points = 0;
        mappedMatches.forEach((m) => {
          if (m.result && userPreds[m.id] === m.result) {
            points += 10;
          }
        });
        setTotalPoints(points);

        if (
          Object.keys(userPreds).length >= mappedMatches.length &&
          mappedMatches.length > 0
        ) {
          setIsSaved(true);
        }
      }
    } catch (err) {
      console.error("Error fetching data:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al cargar los datos del servidor.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrediction = (matchId, value) => {
    if (isSaved) return;
    setPredictions((prev) => ({ ...prev, [matchId]: value }));
  };

  const savePredictions = async () => {
    if (Object.keys(predictions).length < matches.length) {
      Swal.fire({
        icon: "warning",
        title: "Incompleto",
        text: `Por favor, completa todas las predicciones (${Object.keys(predictions).length}/${matches.length}) antes de guardar.`,
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Una vez guardadas no podrás modificarlas.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, guardar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.post(`${API_URL}/save_predictions.php`, {
          cliente_id: user.id,
          predictions: predictions,
        });

        if (response.data.success) {
          setIsSaved(true);
          Swal.fire({
            icon: "success",
            title: "¡Guardado!",
            text: "Tus predicciones han sido registradas en nuestra base de datos.",
            confirmButtonColor: "#2e7d32",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Error: " + response.data.message,
          });
        }
      } catch (err) {
        console.error("Error saving predictions:", err);
        Swal.fire({
          icon: "error",
          title: "Error de conexión",
          text: "Error al conectar con el servidor para guardar.",
        });
      }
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

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <div className="loading-text">Cargando Partidos...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div
        className="dashboard-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <label className="user-label text-sm">PANEL DE PARTICIPANTE</label>
          <div className="">
            <h2
              style={{ fontWeight: "bold", margin: 0, color: "var(--text-dark)" }}
            >
              {user.nombre.toUpperCase()}
            </h2>
            {user.tipo && (
              <h2
                style={{ fontWeight: "bold", margin: 0, color: "#00b7ff" }}
              >
                {user.tipo.toUpperCase()}
              </h2>

            )}
          </div>
          <div
            className="total-points-badge"
            style={{
              marginTop: "5px",
              display: "inline-block",
              background: "var(--primary-color)",
              color: "white",
              padding: "4px 12px",
              borderRadius: "20px",
              fontWeight: "bold",
              fontSize: "0.9rem",
            }}
          >
            TOTAL ACUMULADO: {totalPoints} PUNTOS
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={onLogout}
            className="logout-btn"
            style={{
              padding: "0.5rem 1rem",
              background: "#d34242",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            SALIR
          </button>
        </div>
      </div>

      <div className="matches-grid">
        {matches.map((match) => {
          const status = getMatchStatus(match.date);
          const userPred = predictions[match.id];
          const isCorrect = match.result && userPred === match.result;

          return (
            <div key={match.id} className={`match-card status-${status}`}>
              <div className="match-status-bar"></div>

              <div className="match-header">
                <span className="group-badge">{match.group}</span>
                <div className="match-timing" style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: "800",
                      color: "var(--accent-color)",
                    }}
                  >
                    {new Date(match.date)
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
                    {new Date(match.date)
                      .toLocaleTimeString("es-ES", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })
                      .toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="teams-container">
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
                    src={getFlagUrl(match.teamA)}
                    alt={match.teamA}
                    className="flag-img"
                  />
                  <span className="team-name" style={{ marginTop: "5px" }}>
                    {match.teamA}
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
                    src={getFlagUrl(match.teamB)}
                    alt={match.teamB}
                    className="flag-img"
                  />
                  <span className="team-name" style={{ marginTop: "5px" }}>
                    {match.teamB}
                  </span>
                </div>
              </div>

              <div className="prediction-options">
                <button
                  className={`pred-btn ${userPred === "A" ? "selected" : ""}`}
                  onClick={() => handlePrediction(match.id, "A")}
                  disabled={isSaved}
                >
                  GANA {match.teamA.toUpperCase()}
                </button>
                <button
                  className={`pred-btn ${userPred === "Draw" ? "selected" : ""}`}
                  onClick={() => handlePrediction(match.id, "Draw")}
                  disabled={isSaved}
                >
                  EMPATE
                </button>
                <button
                  className={`pred-btn ${userPred === "B" ? "selected" : ""}`}
                  onClick={() => handlePrediction(match.id, "B")}
                  disabled={isSaved}
                >
                  GANA {match.teamB.toUpperCase()}
                </button>
              </div>

              {match.result && (
                <div
                  className={`match-result ${isCorrect ? "correct" : "incorrect"}`}
                  style={{
                    padding: "10px",
                    textAlign: "center",
                    fontWeight: "bold",
                    fontSize: "0.8rem",
                    backgroundColor: isCorrect ? "#e8f5e9" : "#ffebee",
                    color: isCorrect ? "#2e7d32" : "#c62828",
                    borderTop: "1px solid #eee",
                  }}
                >
                  <div style={{ marginBottom: "4px", fontSize: "0.9rem" }}>
                    RESULTADO:{" "}
                    {match.result === "A"
                      ? match.teamA
                      : match.result === "B"
                        ? match.teamB
                        : "Empate"}
                  </div>
                  <div style={{ textTransform: "uppercase" }}>
                    {isCorrect ? "¡ACERTASTE! (+10 pts)" : "FALLASTE (0 pts)"}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isSaved && (
        <div
          className="actions-bar"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "3rem",
            padding: "2rem",
            borderRadius: "5px",
            boxShadow: "0 -10px 25px rgba(0,0,0,0.05)",
            backdropFilter: "blur(5px)",
          }}
        >
          <button
            onClick={savePredictions}
            className="save-btn"
            style={{
              background: "linear-gradient(135deg, #2e7d32 0%, #43a047 100%)",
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
              boxShadow: "0 10px 20px rgba(46, 125, 50, 0.3)",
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
            <Save size={24} /> GUARDAR TODA MI POLLA
          </button>
          <div
            style={{
              marginTop: "1.5rem",
              padding: "8px 20px",
              background: "#fff3e0",
              borderLeft: "4px solid #ff9800",
              borderRadius: "5px",
              color: "#e65100",
              fontSize: "0.9rem",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "1.2rem" }}>⚠️</span>
            UNA VEZ GUARDADA, NO PODRÁS MODIFICAR TUS PREDICCIONES.
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
