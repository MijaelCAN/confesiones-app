import React from "react";

interface ThankYouScreenProps {
  answer: "mas" | "amigos";
}

const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ answer }) => {
  const getMessage = () => {
    if (answer === "mas") {
      return {
        title: "¡Adely, Bienvenida a mi Mundo! 💗",
        subtitle: "Esto significa todo para mí",
        message:
          "Gracias por tu honestidad y por abrirte a la posibilidad. Tu respuesta acaba de hacer mi día especial. Estoy emocionado por lo que podamos construir juntos. De verdad, importas mucho.",
        emoji: "💗",
        color: "romantic",
      };
    } else {
      return {
        title: "Adely, gracias por ser sincera 🤝",
        subtitle: "Respeto mucho tu honestidad",
        message:
          "Todo claro, seguimos en contacto.",
        emoji: "🤝",
        color: "friendship",
      };
    }
  };

  const content = getMessage();

  return (
    <div className="thank-you-screen">
      <div className="thank-you-content">
        <div className="thank-you-emoji">{content.emoji}</div>
        <h1>{content.title}</h1>
        <p style={{ fontSize: "14px", color: "rgba(255, 250, 205, 0.7)", marginBottom: "20px", fontWeight: 500 }}>
          {content.subtitle}
        </p>
        <p>{content.message}</p>
        <div className="thank-you-footer">
          <p className="small-text">✓ Respuesta guardada correctamente</p>
        </div>
      </div>
    </div>
  );
};

export default ThankYouScreen;
