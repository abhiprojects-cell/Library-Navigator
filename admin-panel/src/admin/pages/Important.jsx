import { useEffect, useState } from "react";
import { Megaphone, Trash2, Save, Info, AlertCircle, Loader2 } from "lucide-react";

export default function ImportantMessageAdmin() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [currentMessage, setCurrentMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const API = "http://localhost:5000/api/important-message";

  // 🔁 Fetch current important message
  const fetchMessage = async () => {
    setFetching(true);
    try {
      const res = await fetch(API);
      const data = await res.json();
      setCurrentMessage(data);
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchMessage();
  }, []);

  // ➕ Add / Replace message
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, message }),
      });

      const data = await res.json();
      setCurrentMessage(data.data);
      setTitle("");
      setMessage("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ❌ Delete message
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to remove this important message?")) return;

    try {
      await fetch(API, { method: "DELETE" });
      setCurrentMessage(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 font-sans text-slate-800">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200">
          <Megaphone className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Important Message</h1>
          <p className="text-slate-500 mt-1">Manage the global announcement banner visible to all users.</p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Left Column: Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
            <Save className="w-4 h-4 text-slate-500" />
            <h2 className="font-semibold text-slate-700">
              {currentMessage ? "Update Message" : "Create Message"}
            </h2>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Announcement Title</label>
              <input
                type="text"
                placeholder="e.g. System Maintenance"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Message Content</label>
              <textarea
                placeholder="Details about the announcement..."
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-70 disabled:pointer-events-none shadow-md shadow-indigo-200"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
              {loading ? "Publishing..." : "Publish Announcement"}
            </button>
          </form>
        </div>

        {/* Right Column: Preview / Current Status */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
              <Info className="w-4 h-4 text-slate-500" />
              <h2 className="font-semibold text-slate-700">Current Active Message</h2>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              {fetching ? (
                 <div className="flex flex-col items-center justify-center h-48 text-slate-400 gap-2">
                   <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
                   <span className="text-sm">Loading status...</span>
                 </div>
              ) : currentMessage ? (
                <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-6 flex-1">
                  <div className="absolute top-0 right-0 p-4 opacity-50">
                    <AlertCircle className="w-24 h-24 text-amber-200 transform rotate-12 translate-x-8 -translate-y-8" />
                  </div>
                  
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700 mb-4 border border-amber-200">
                      <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                      Live Now
                    </span>

                    <h3 className="text-xl font-bold text-slate-900 mb-2">{currentMessage.title}</h3>
                    <p className="text-slate-700 leading-relaxed">{currentMessage.message}</p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-amber-200/50 flex justify-end">
                    <button
                      onClick={handleDelete}
                      className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remove Announcement
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center h-full min-h-[200px] text-center p-6 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Megaphone className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900">No Active Announcement</h3>
                  <p className="text-slate-500 text-sm mt-1 max-w-xs">
                    There is currently no important message displayed to users. Use the form to create one.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
