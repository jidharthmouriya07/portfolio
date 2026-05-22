import { useEffect, useState } from "react";

export default function CustomCursor() {
    const [pos, setPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const move = (e) => {
            setPos({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);

    return (
        <div
            className="fixed w-40 h-40 rounded-full bg-blue-500/20 blur-3xl pointer-events-none z-50"
            style={{
                transform: `translate(${pos.x - 80}px, ${pos.y - 80}px)`,
            }}
        />
    );
}