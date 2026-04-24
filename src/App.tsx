import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ConfessionMessage from "./components/ConfessionMessage";
import ResponseButtons from "./components/ResponseButtons";
import ThankYouScreen from "./components/ThankYouScreen";
import AdminPanel from "./components/AdminPanel";
import Welcome from "./components/Welcome";
import { getResponseByRespondentId } from "./services/firebaseService";
import "./App.css";

const App: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [answered, setAnswered] = useState<"mas" | "amigos" | null>(null);
  const [respondentId, setRespondentId] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const initializeApp = async () => {
      // Check if admin panel
      if (location.pathname === "/admin/ver-respuesta") {
        setShowAdmin(true);
        setLoading(false);
        return;
      }

      // Generate or retrieve respondent ID
      let id = localStorage.getItem("respondentId");
      if (!id) {
        id = `respondent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem("respondentId", id);
      }
      setRespondentId(id);

      // Check if already answered
      const hasAnswered = sessionStorage.getItem("hasAnswered");
      if (hasAnswered) {
        const storedAnswer = sessionStorage.getItem("selectedAnswer") as "mas" | "amigos";
        setAnswered(storedAnswer);
      } else {
        // Check Firebase to prevent re-submission
        try {
          const existingResponse = await getResponseByRespondentId(id);
          if (existingResponse) {
            setAnswered(existingResponse.answer);
            sessionStorage.setItem("hasAnswered", "true");
            sessionStorage.setItem("selectedAnswer", existingResponse.answer);
          }
        } catch (error) {
          console.error("Error checking previous response:", error);
        }
      }

      setLoading(false);
    };

    initializeApp();
  }, [location.pathname]);

  const handleReveal = () => {
    setRevealed(true);
  };

  const handleRespond = (answer: "mas" | "amigos") => {
    setAnswered(answer);
    sessionStorage.setItem("hasAnswered", "true");
    sessionStorage.setItem("selectedAnswer", answer);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="background">
          <div className="moon"></div>
        </div>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Cargando...</p>
        </div>
      </div>
    );
  }

  if (showAdmin) {
    return (
      <div className="app">
        <div className="background">
          <div className="moon"></div>
        </div>
        <AdminPanel />
      </div>
    );
  }

  return (
    <div className="app">
      <div className="background">
        <div className="moon"></div>
      </div>
      {showWelcome && <Welcome onStart={() => setShowWelcome(false)} />}
      <div className="container" style={{ opacity: showWelcome ? 0.3 : 1, pointerEvents: showWelcome ? "none" : "auto", transition: "opacity 0.3s ease" }}>
        {answered ? (
          <ThankYouScreen answer={answered} />
        ) : (
          <>
            <ConfessionMessage
              onReveal={handleReveal}
              revealed={revealed}
              submissionTime={Date.now() - 5 * 60 * 60 * 1000}
            />
            <ResponseButtons
              revealed={revealed}
              onRespond={handleRespond}
              respondentId={respondentId}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
