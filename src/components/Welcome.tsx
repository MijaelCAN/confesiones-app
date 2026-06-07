import React from "react";

interface WelcomeProps {
  onStart: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-stars">📁✨</div>
        <h2 style={{ marginBottom: "10px" }}>Archivo recuperado</h2>
        <p className="welcome-subtitle">expediente N.° 001 esperando lectura...</p>
        <button className="welcome-button" onClick={onStart}>
          📖 Ver expediente
        </button>
      </div>
    </div>
  );
};

export default Welcome;
