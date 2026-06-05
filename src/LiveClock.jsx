// src/LiveClock.jsx
import { useState, useEffect } from "react";

function LiveClock() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) return;

        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(interval); // cleanup
    }, [running]);

    return (
        <div style={{ border: "1px solid #ccc", padding: "20px", width: "300px" }}>
            <h2>🕐 Live Clock</h2>
            <p>Current Time: {time}</p>
            <button onClick={() => setRunning(true)}>Start</button>
            <button onClick={() => setRunning(false)}>Stop</button>
        </div>
    );
}

export default LiveClock;