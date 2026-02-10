interface CounterButtonProps {
    count: number;
    onIncrement: () => void;
    buttonLabel: string;
}

export function CounterButton({count, onIncrement, buttonLabel}: CounterButtonProps) {
    return (
        <div className="counter-button-wrapper">
            <button className="counter-btn" onClick={onIncrement}>
                {buttonLabel}
            </button>
            <p className="count-display">Contador: {count}</p>
        </div>
    );
}
