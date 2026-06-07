import React from "react";
import { SceneNode } from "../utils/story";

interface StoryScreenProps {
  node: SceneNode;
  onChoice: (next: string) => void;
}

const StoryScreen: React.FC<StoryScreenProps> = ({ node, onChoice }) => {
  return (
    <div className="confession-container">
      <div className="message-wrapper">
        <div className="revealed-message">
          {node.title && <h2 className="story-title">{node.title}</h2>}
          <div className="message-text">
            {node.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="response-buttons story-choices">
        {node.choices.map((choice) => (
          <button
            key={choice.next}
            className="button button-choice"
            onClick={() => onChoice(choice.next)}
          >
            {choice.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StoryScreen;
