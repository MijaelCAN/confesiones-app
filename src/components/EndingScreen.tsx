import React, { useEffect, useState } from "react";
import { EndingNode } from "../utils/story";
import { getReaders } from "../services/firebaseService";

interface EndingScreenProps {
  node: EndingNode;
  onReplay: (next: string) => void;
}

const EndingScreen: React.FC<EndingScreenProps> = ({ node, onReplay }) => {
  const [readerCount, setReaderCount] = useState<number | null>(null);

  useEffect(() => {
    if (!node.isReal) {
      return;
    }
    let cancelled = false;
    getReaders()
      .then((readers) => {
        if (!cancelled) {
          setReaderCount(readers.length);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReaderCount(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [node.isReal]);

  return (
    <div className="thank-you-screen">
      <div className="thank-you-content">
        <div className="thank-you-emoji">{node.isReal ? "📁" : "🔁"}</div>
        <h1>{node.title}</h1>
        {node.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        {node.isReal && (
          <div className="thank-you-footer">
            <p className="small-text">
              {readerCount === null
                ? "✓ Lectura registrada en el expediente"
                : `📖 ${readerCount} persona${readerCount === 1 ? "" : "s"} ${readerCount === 1 ? "ha" : "han"} llegado hasta aquí`}
            </p>
          </div>
        )}
        <button className="button button-choice ending-replay" onClick={() => onReplay(node.replayTo)}>
          {node.replayLabel}
        </button>
      </div>
    </div>
  );
};

export default EndingScreen;
