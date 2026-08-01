import { useState, useEffect, useRef } from "react";
import MainLayout from "../layouts/MainLayout";
import axios from "axios";
import { trackPageVisit, trackTimeSpent, trackAIAssistantMessage } from "../context/StatsContext";

function Assistant() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm your EduGenie AI Assistant 🎓 Ask me anything about your subjects, concepts, formulas, or exam prep!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    trackPageVisit("assistant");
    const start = Date.now();
    return () => {
      const seconds = Math.round((Date.now() - start) / 1000);
      trackTimeSpent("assistant", seconds);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    trackAIAssistantMessage();

    try {
      const res = await axios.post("http://127.0.0.1:5000/ai-assistant", {
        messages: [...messages, userMsg]
      });
      setMessages(prev => [...prev, { role: "assistant", content: res.data.reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "Error getting response." }]);
    }
    setLoading(false);
  };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">AI Assistant 🤖</h1>
      <p className="text-gray-400 mt-2">Ask anything — concepts, formulas, exam tips, problem solving</p>

      <div className="mt-8 bg-white/5 border border-white/10 rounded-3xl flex flex-col" style={{ height: "65vh" }}>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] p-4 rounded-2xl text-sm leading-7 ${
                msg.role === "user"
                  ? "bg-purple-600 text-white"
                  : "bg-white/10 text-gray-200"
              }`}>
                {msg.content.split("\n").filter(l => l.trim()).map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white/10 text-gray-400 p-4 rounded-2xl text-sm animate-pulse">
                EduGenie is thinking...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-white/10 p-4 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Ask about any topic, formula, or concept..."
            className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-5 py-3 text-white outline-none focus:border-purple-500"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-2xl font-bold transition disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="mt-6">
        <p className="text-gray-400 text-sm mb-3">Quick questions:</p>
        <div className="flex flex-wrap gap-2">
          {[
            "Explain Dijkstra's algorithm",
            "What is normalization in DBMS?",
            "Explain OS scheduling algorithms",
            "What is overfitting in ML?",
            "Explain TCP/IP model",
          ].map((q, i) => (
            <button key={i} onClick={() => { setInput(q); }}
              className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm text-gray-300 hover:border-purple-500 transition">
              {q}
            </button>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export default Assistant;