import React, { useState } from "react";
import { getTimeSinceSubmission } from "../utils/timeUtils";

interface ConfessionMessageProps {
  onReveal: () => void;
  revealed: boolean;
  submissionTime: number;
}

const ConfessionMessage: React.FC<ConfessionMessageProps> = ({
  onReveal,
  revealed,
  submissionTime,
}) => {
  const [elapsedTime, setElapsedTime] = useState(getTimeSinceSubmission(submissionTime));

  React.useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime(getTimeSinceSubmission(submissionTime));
    }, 60000);
    return () => clearInterval(interval);
  }, [submissionTime]);

  const confessionText =
    "Adely, te soy sincero… Me encanta hablar contigo, la paso increíble, pero no estoy en un punto de solo amistad. Tampoco quiero forzar nada, y sé que vienes de cosas recientes, pero prefiero tenerlo claro contigo: ¿Tú me ves solo como amigo o podría ser algo más?";

  return (
    <div className="confession-container">
      <div className="message-wrapper">
        {!revealed ? (
          <div className="hidden-message">
            <p style={{ marginBottom: "20px", color: "rgba(255, 250, 205, 0.7)", fontSize: "14px", fontWeight: 500 }}>
              ✨ Tienes un mensaje
            </p>
            <button className="reveal-button" onClick={onReveal}>
              Abrir Mensaje
            </button>
            <div className="time-info">
              <p>Enviado: <span>{elapsedTime}</span></p>
            </div>
          </div>
        ) : (
          <div className="revealed-message">
            <div className="message-text">
              <p>{confessionText}</p>
            </div>
            <div className="time-info">
              <p>Enviado: <span>{elapsedTime}</span></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfessionMessage;
