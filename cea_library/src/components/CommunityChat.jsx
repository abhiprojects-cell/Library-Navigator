import { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import { Send, Users, MessageCircle, AlertCircle, Hash } from "lucide-react";

const socket = io("http://localhost:5000");

export default function CommunityChat() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [online, setOnline] = useState(0);
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);
  const typingTimer = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    socket.on("oldMessages", (data) => setMessages(data));
    socket.on("newMessage", (data) => setMessages((prev) => [...prev, data]));
    socket.on("online", setOnline);
    socket.on("typing", setTyping);
    socket.on("error", (err) => {
      setError(err);
      setTimeout(() => setError(""), 3000);
    });

    return () => {
      socket.off("oldMessages");
      socket.off("newMessage");
      socket.off("online");
      socket.off("typing");
      socket.off("error");
      if (typingTimer.current) clearTimeout(typingTimer.current);
    };
  }, []);

  const sendMessage = () => {
    if (!msg.trim()) return;
    socket.emit("sendMessage", {
      username: user.name || "Anonymous",
      message: msg,
    });
    socket.emit("typing", false);
    setMsg("");
  };

  const handleTyping = (e) => {
    const text = e.target.value;
    setMsg(text);
    if (typingTimer.current) clearTimeout(typingTimer.current);
    if (text.trim().length > 0) {
      socket.emit("typing", true);
      typingTimer.current = setTimeout(
        () => socket.emit("typing", false),
        2000,
      );
    } else {
      socket.emit("typing", false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const isMyMessage = (username) => username === (user.name || "Anonymous");

  // Helper for avatar colors
  const getAvatarColor = (name) => {
    const colors = [
      "bg-blue-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-indigo-500",
      "bg-teal-500",
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
              <Hash size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800">
                community chat 
              </h1>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <p className="text-xs font-medium text-slate-500">
                  {online} members active
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Canvas */}
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="text-slate-400" size={32} />
              </div>
              <h3 className="text-slate-800 font-semibold">No history yet</h3>
              <p className="text-slate-500 text-sm">
                Be the first to break the ice!
              </p>
            </div>
          ) : (
            messages.map((m, index) => {
              const mine = isMyMessage(m.username);
              return (
                <div
                  key={m.id || index}
                  className={`flex w-full ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex items-end gap-2 max-w-[80%] ${mine ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {!mine && (
                      <div
                        className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${getAvatarColor(m.username)}`}
                      >
                        {m.username.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="flex flex-col">
                      {!mine && (
                        <span className="text-[11px] font-bold text-slate-500 ml-1 mb-1 uppercase tracking-wider">
                          {m.username}
                        </span>
                      )}
                      <div
                        className={`px-4 py-2.5 rounded-2xl shadow-sm text-sm leading-relaxed ${
                          mine
                            ? "bg-blue-600 text-white rounded-br-none"
                            : "bg-white border border-slate-200 text-slate-700 rounded-bl-none"
                        }`}
                      >
                        {m.message}
                      </div>
                      <span
                        className={`text-[10px] text-slate-400 mt-1 font-medium ${mine ? "text-right" : "text-left"}`}
                      >
                        {new Date(m.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {typing && (
            <div className="flex items-center gap-2 animate-pulse">
              <div className="flex gap-1 bg-slate-100 px-3 py-2 rounded-full border border-slate-200">
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="p-4 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          {error && (
            <div className="mb-3 p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-xs font-medium">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <div className="relative flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-1.5 transition-all focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50">
            <textarea
              value={msg}
              onChange={handleTyping}
              onKeyDown={handleKeyPress}
              placeholder="Message #general..."
              rows={1}
              className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-2.5 px-3 text-sm text-slate-700 placeholder:text-slate-400 max-h-32"
            />
            <button
              onClick={sendMessage}
              disabled={!msg.trim()}
              className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl transition-all shadow-sm active:scale-95"
            >
              <Send size={18} strokeWidth={2.5} />
            </button>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 text-center font-medium">
            Press{" "}
            <span className="bg-slate-100 px-1 rounded border">Enter</span> to
            send,{" "}
            <span className="bg-slate-100 px-1 rounded border">
              Shift + Enter
            </span>{" "}
            for new line
          </p>
        </div>
      </footer>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
}
