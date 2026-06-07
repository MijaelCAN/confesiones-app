import React, { useState, useEffect } from "react";
import { getReaders, Reader } from "../services/firebaseService";
import { formatDateTime } from "../utils/timeUtils";
import { ADMIN_PASSWORD } from "../utils/environment";

const AdminPanel: React.FC = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [readers, setReaders] = useState<Reader[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authenticated) {
      loadReaders();
      const interval = setInterval(loadReaders, 5000);
      return () => clearInterval(interval);
    }
  }, [authenticated]);

  const loadReaders = async () => {
    setLoading(true);
    try {
      const data = await getReaders();
      setReaders(data.sort((a, b) => b.timestamp - a.timestamp));
      setError("");
    } catch (err) {
      setError("Error al cargar lectores");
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
        <h2>📊 Estadísticas del expediente</h2>
        <button
          className="logout-btn"
          onClick={() => {
            setAuthenticated(false);
            setReaders([]);
          }}
        >
          Cerrar sesión
        </button>
      </div>

      <div className="stats">
        <div className="stat-box positive">
          <h3>📖 Lectores que llegaron al final real</h3>
          <p className="stat-number">{readers.length}</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="responses-list">
        <h3>📋 Historial de lecturas completas</h3>
        {loading ? (
          <p style={{ textAlign: "center", color: "rgba(255, 250, 205, 0.5)" }}>⏳ Cargando...</p>
        ) : readers.length === 0 ? (
          <p className="no-responses">Aún nadie ha llegado al final del expediente... ¡Dale tiempo! ⏰</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="responses-table">
              <thead>
                <tr>
                  <th>Hora exacta</th>
                  <th>Identificador</th>
                </tr>
              </thead>
              <tbody>
                {readers.map((reader) => (
                  <tr key={reader.id} className="positive">
                    <td>{formatDateTime(reader.timestamp)}</td>
                    <td className="respondent-id">
                      <code>{reader.respondentId}</code>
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
