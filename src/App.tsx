import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import StoryScreen from "./components/StoryScreen";
import EndingScreen from "./components/EndingScreen";
import AdminPanel from "./components/AdminPanel";
import Welcome from "./components/Welcome";
import { registerCompletedReading, getReaderByRespondentId } from "./services/firebaseService";
import { STORY, START_NODE } from "./utils/story";
import "./App.css";

const App: React.FC = () => {
  const [currentNodeId, setCurrentNodeId] = useState(START_NODE);
  const [respondentId, setRespondentId] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [hasRegisteredReading, setHasRegisteredReading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const initializeApp = async () => {
      if (location.pathname === "/admin/ver-respuesta") {
        setShowAdmin(true);
        setLoading(false);
        return;
      }

      let id = localStorage.getItem("respondentId");
      if (!id) {
        id = `lector_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem("respondentId", id);
      }
      setRespondentId(id);

      try {
        const existingReader = await getReaderByRespondentId(id);
        if (existingReader) {
          setHasRegisteredReading(true);
        }
      } catch (error) {
        console.error("Error checking previous reading:", error);
      }

      setLoading(false);
    };

    initializeApp();
  }, [location.pathname]);

  const handleChoice = async (nextId: string) => {
    const nextNode = STORY[nextId];
    if (nextNode?.kind === "ending" && nextNode.isReal && !hasRegisteredReading && respondentId) {
      try {
        await registerCompletedReading(respondentId);
        setHasRegisteredReading(true);
      } catch (error) {
        console.error("Error registering reading:", error);
      }
    }
    setCurrentNodeId(nextId);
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

  const currentNode = STORY[currentNodeId];

  return (
    <div className="app">
      <div className="background">
        <div className="moon"></div>
      </div>
      {showWelcome && <Welcome onStart={() => setShowWelcome(false)} />}
      <div className="container" style={{ opacity: showWelcome ? 0.3 : 1, pointerEvents: showWelcome ? "none" : "auto", transition: "opacity 0.3s ease" }}>
        {currentNode.kind === "scene" ? (
          <StoryScreen node={currentNode} onChoice={handleChoice} />
        ) : (
          <EndingScreen node={currentNode} onReplay={handleChoice} />
        )}
      </div>
    </div>
  );
};

export default App;
