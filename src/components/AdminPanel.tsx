import React, { useState, useEffect } from "react";
import { getResponses, Response } from "../services/firebaseService";
import { formatDateTime } from "../utils/timeUtils";
import { ADMIN_PASSWORD } from "../utils/environment";

const AdminPanel: React.FC = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [responses, setResponses] = useState<Response[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authenticated) {
      loadResponses();
      const interval = setInterval(loadResponses, 5000);
      return () => clearInterval(interval);
    }
  }, [authenticated]);

  const loadResponses = async () => {
    setLoading(true);
    try {
      const data = await getResponses();
      setResponses(data.sort((a, b) => b.timestamp - a.timestamp));
      setError("");
    } catch (err) {
      setError("Error al cargar respuestas");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setPassword("");
      setError("");
    } else {
      setError("Contraseña incorrecta");
      setPassword("");
    }
  };

  const getAnswerLabel = (answer: "mas" | "amigos") => {
    return answer === "mas" ? "💗 Algo más" : "🤝 Solo amigos";
  };

  const getAnswerCount = (answer: "mas" | "amigos") => {
    return responses.filter((r) => r.answer === answer).length;
  };

  if (!authenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login-box">
          <h2>🔒 Panel Secreto</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Contraseña de acceso"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            <button type="submit">Desbloquear</button>
            {error && <p className="error">{error}</p>}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>📊 Panel de Administración</h2>
        <button
          className="logout-btn"
          onClick={() => {
            setAuthenticated(false);
            setResponses([]);
          }}
        >
          Cerrar sesión
        </button>
      </div>

      <div className="stats">
        <div className="stat-box">
          <h3>📈 Total de respuestas</h3>
          <p className="stat-number">{responses.length}</p>
        </div>
        <div className="stat-box positive">
          <h3>💗 Algo más</h3>
          <p className="stat-number">{getAnswerCount("mas")}</p>
        </div>
        <div className="stat-box neutral">
          <h3>🤝 Solo amigos</h3>
          <p className="stat-number">{getAnswerCount("amigos")}</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="responses-list">
        <h3>📋 Historial de respuestas</h3>
        {loading ? (
          <p style={{ textAlign: "center", color: "rgba(255, 250, 205, 0.5)" }}>⏳ Cargando...</p>
        ) : responses.length === 0 ? (
          <p className="no-responses">Aún no hay respuestas... ¡Dale tiempo! ⏰</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="responses-table">
              <thead>
                <tr>
                  <th>Respuesta</th>
                  <th>Hora exacta</th>
                  <th>Identificador</th>
                </tr>
              </thead>
              <tbody>
                {responses.map((response) => (
                  <tr key={response.id} className={response.answer === "mas" ? "positive" : "neutral"}>
                    <td style={{ fontWeight: 600 }}>{getAnswerLabel(response.answer)}</td>
                    <td>{formatDateTime(response.timestamp)}</td>
                    <td className="respondent-id">
                      <code>{response.respondentId}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
