import React, { useState, useRef, useEffect } from "react";

const CHAT_API_URL = "/api/chat";

export default function Home() {
  const [messages, setMessages] = useState([
    { id: 1, from: "ai", text: "Hello hello! I’m Nicla’s AI clone, NiclaGPT if you prefer." },
    { id: 2, from: "ai", text: "Ask me about my CV, skills, and experiences as if you were a future colleague!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMessage = { id: Date.now(), from: "user", text };
    setMessages((m) => [...m, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const resp = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!resp.ok) throw new Error("Chat API error");
      const data = await resp.json();

      const aiMessage = { id: Date.now() + 1, from: "ai", text: data.reply || "(no reply)" };
      setMessages((m) => [...m, aiMessage]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { id: Date.now() + 2, from: "ai", text: "Sorry — I couldn’t reach the chat service right now." },
      ]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg overflow-hidden p-6">
        <h1 className="text-xl font-bold text-indigo-600 mb-4">NiclaGPT</h1>
        <div className="flex-1 overflow-y-auto mb-4" style={{ maxHeight: "60vh" }}>
          <ul className="space-y-4">
            {messages.map((m) => (
              <li key={m.id} className={m.from === "user" ? "text-right" : "text-left"}>
                <span
                  className={`inline-block px-4 py-2 rounded-2xl shadow ${
                    m.from === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {m.text}
                </span>
              </li>
            ))}
            <div ref={bottomRef} />
          </ul>
        </div>

        <form onSubmit={sendMessage} className="mt-2 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={loading ? "Waiting for reply..." : "Ask me HR-style questions"}
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-full bg-indigo-600 text-white disabled:opacity-60"
          >
            {loading ? "..." : "Send"}
          </button>
        </form>
      </div>
    </main>
  );
}