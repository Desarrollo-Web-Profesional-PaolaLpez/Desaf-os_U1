import {useState} from "react";
import {CounterButton} from "./CounterButton";
import "./SharedCounter.css";

export function SharedCounter() {
    // 1. Mueve el estado count desde los botones individuales hacia el componente padre común más cercano
    const [count, setCount] = useState(0);

    // Función para incrementar el contador
    const incrementCount = () => {
        setCount((prevCount) => prevCount + 1);
    };

    // Función para reiniciar el contador
    const resetCount = () => {
        setCount(0);
    };

    return (
        <div className="shared-counter-container">
            <div className="header-with-reset">
                <h2>Desafío: Levantar el Estado (Lifting State Up)</h2>
                <button className="reset-btn" onClick={resetCount} title="Reiniciar contador">
                    🔄
                </button>
            </div>
            <p className="description">Presiona cualquier botón para incrementar ambos contadores</p>

            <div className="buttons-grid">
                {/* 2. Pasa el valor del estado y la función para actualizarlo a cada hijo a través de las props */}
                {/* 3. Configura los componentes hijos para que lean estas props */}
                <CounterButton count={count} onIncrement={incrementCount} buttonLabel="Botón 1 🔘" />
                <CounterButton count={count} onIncrement={incrementCount} buttonLabel="Botón 2 🔘" />
            </div>

            <div className="shared-info">
                <p>
                    Estado compartido total: <strong>{count}</strong>
                </p>
            </div>
        </div>
    );
}
