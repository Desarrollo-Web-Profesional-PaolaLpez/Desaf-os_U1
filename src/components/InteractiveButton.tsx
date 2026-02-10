import {useState} from "react";
import "./InteractiveButton.css";

export function InteractiveButton() {
    // 1. Importa y utiliza el Hook useState para declarar una variable de estado
    const mensajes = [
        "🎉 ¡Presiónameeeeeee!",
        "⚡ ¡Excelente clic!",
        "🚀 ¡Vamos por más!",
        "💪 ¡Sigue adelante!",
        "🌟 ¡Eres increíble!",
        "🎊 ¡Un clic más!",
        "✨ ¡Mágico!",
        "🔥 ¡Muy bien!",
    ];

    const [indice, setIndice] = useState(0);

    // 2. Crea una función controladora de eventos que actualice ese estado
    const handleClick = () => {
        setIndice((indiceAnterior) => (indiceAnterior + 1) % mensajes.length);
    };

    return (
        <div className="button-container">
            {/* 3. Pasa la función al atributo onClick del botón sin paréntesis */}
            <button className="interactive-btn" onClick={handleClick}>
                {mensajes[indice]}
            </button>
            <p className="counter">Has hecho click {indice} veces</p>
        </div>
    );
}
