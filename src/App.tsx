import {InteractiveButton} from "./components/InteractiveButton";
import {SharedCounter} from "./components/SharedCounter";
import "./App.css";

function App() {
    return (
        <>
            <h1>Desafíos React - Estado e Interacción</h1>

            <div className="card">
                <InteractiveButton />
            </div>

            <div className="card">
                <SharedCounter />
            </div>
        </>
    );
}

export default App;
