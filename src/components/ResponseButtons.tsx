import React, { useState } from "react";
import { saveResponse } from "../services/firebaseService";

interface ResponseButtonsProps {
  revealed: boolean;
  onRespond: (answer: "mas" | "amigos") => void;
  respondentId: string;
}

const ResponseButtons: React.FC<ResponseButtonsProps> = ({
  revealed,
  onRespond,
  respondentId,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleResponse = async (answer: "mas" | "amigos") => {
    setLoading(true);
    setError("");
    try {
      await saveResponse(answer, respondentId);
      onRespond(answer);
    } catch (err) {
      setError("Hubo un error al guardar tu respuesta. Por favor intenta de nuevo.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!revealed) {
    return null;
  }

  return (
    <div className="response-buttons">
      {error && <div className="error-message">{error}</div>}
      <div style={{ textAlign: "center", marginBottom: "8px", color: "rgba(255, 250, 205, 0.6)", fontSize: "13px", fontWeight: 500 }}>
        ¿Cuál es tu respuesta?
      </div>
      <button
        className="button button-yes"
        onClick={() => handleResponse("mas")}
        disabled={loading}
        title="Sí, me gustaría explorar esto contigo"
      >
        <span>💗</span> Algo más
      </button>
      <button
        className="button button-no"
        onClick={() => handleResponse("amigos")}
        disabled={loading}
        title="Prefiero mantener la amistad"
      >
        <span>🤝</span> Solo amigos
      </button>
      {loading && <p className="loading">⏳ Guardando tu respuesta...</p>}
    </div>
  );
};

export default ResponseButtons;
