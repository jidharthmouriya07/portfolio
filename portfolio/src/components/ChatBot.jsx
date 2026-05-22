import { useState } from "react";

export default function ChatBot() {
    const [open, setOpen] = useState(false);
    const [msg, setMsg] = useState("");
    const [chat, setChat] = useState([]);

    const reply = (text) => {
        if (text.toLowerCase().includes("hello")) return "Hi 👋 I am your portfolio bot";
        if (text.toLowerCase().includes("skills")) return "React, Node, GSAP, Tailwind 🚀";
        return "I am still learning... 🤖";
    };

    const send = () => {
        if (!msg) return;
        const userMsg = msg;
        setChat([...chat, { role: "user", text: msg }]);
        setMsg("");

        setTimeout(() => {
            setChat((c) => [...c, { role: "bot", text: reply(userMsg) }]);
        }, 500);
    };

    return (
        <div className="fixed bottom-5 right-5 z-50">
            {open && (
                <div className="w-72 h-96 bg-black/70 backdrop-blur-xl border border-white/10 rounded-xl p-3 flex flex-col">
                    <div className="flex-1 overflow-auto text-sm space-y-2">
                        {chat.map((c, i) => (
                            <div key={i} className={c.role === "user" ? "text-right" : ""}>
                                <span className="bg-white/10 px-2 py-1 rounded">
                                    {c.text}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-2 mt-2">
                        <input
                            value={msg}
                            onChange={(e) => setMsg(e.target.value)}
                            className="flex-1 px-2 py-1 bg-white/10 rounded"
                        />
                        <button onClick={send}>Send</button>
                    </div>
                </div>
            )}

            <button
                onClick={() => setOpen(!open)}
                className="px-4 py-2 bg-blue-500 rounded-full"
            >
                AI
            </button>
        </div>
    );
}