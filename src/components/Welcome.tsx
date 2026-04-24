import React from "react";

interface WelcomeProps {
  onStart: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-stars">✨✨✨</div>
        <h2 style={{ marginBottom: "10px" }}>Adely,</h2>
        <p className="welcome-subtitle">tienes un mensaje esperándote...</p>
        <button className="welcome-button" onClick={onStart}>
          📖 Ver mensaje
        </button>
        {/*<p className="welcome-hint">Este es un momento importante para mí</p>*/}
      </div>
    </div>
  );
};

export default Welcome;
