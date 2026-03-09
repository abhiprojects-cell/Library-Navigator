import { useEffect, useState } from "react";
import { Mail, Trash2, User, Calendar, MessageSquare, Search, Inbox, RefreshCcw } from "lucide-react";

export default function AdminContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const API = "http://localhost:5000/api/contact";
  // GET -> getAllContactMessages

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch(API);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Filter messages based on search term
  const filteredMessages = messages.filter(
    (msg) =>
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              <Mail className="w-8 h-8 text-indigo-600" />
              Contact Messages
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              Manage and reply to inquiries from your users.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="relative group">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                placeholder="Search messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-full md:w-64 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm"
              />
            </div>
            <button 
              onClick={fetchMessages}
              className="p-2.5 text-gray-500 hover:text-indigo-600 bg-white border border-gray-200 hover:border-indigo-200 rounded-lg transition-all shadow-sm hover:shadow"
              title="Refresh Messages"
            >
              <RefreshCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats Row (Optional, but adds to "dashboard" feel) */}
        {!loading && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 rounded-lg">
                        <Inbox className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Total Messages</p>
                        <p className="text-lg font-bold text-gray-900">{messages.length}</p>
                    </div>
                </div>
            </div>
        )}


        {/* Content Section */}
        {loading ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[1, 2, 3, 4, 5, 6].map((i) => (
               <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-pulse h-64">
                 <div className="flex items-center gap-4 mb-6">
                   <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                   <div className="space-y-2">
                     <div className="w-24 h-4 bg-gray-200 rounded"></div>
                     <div className="w-32 h-3 bg-gray-200 rounded"></div>
                   </div>
                 </div>
                 <div className="space-y-3">
                    <div className="w-full h-3 bg-gray-200 rounded"></div>
                    <div className="w-full h-3 bg-gray-200 rounded"></div>
                    <div className="w-2/3 h-3 bg-gray-200 rounded"></div>
                 </div>
               </div>
             ))}
           </div>
        ) : filteredMessages.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Inbox className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">No messages found</h3>
            <p className="text-gray-500 max-w-sm mx-auto">
              {searchTerm ? `No results for "${searchTerm}"` : "Your inbox is completely empty. New messages will appear here."}
            </p>
            {searchTerm && (
                <button 
                    onClick={() => setSearchTerm("")}
                    className="mt-4 text-indigo-600 font-medium hover:text-indigo-700 text-sm"
                >
                    Clear search
                </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMessages.map((msg) => (
              <div
                key={msg._id}
                className="group bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300 flex flex-col"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-indigo-200 shadow-lg">
                      {getInitials(msg.name)}
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900 text-sm">{msg.name}</h2>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        {formatDate(msg.createdAt)}
                      </div>
                    </div>
                  </div>
                  {/* Delete Action (Visual only matching original) */}
                   {/* You might want to implement a real delete function here */}
                </div>

                {/* Card Content */}
                <div className="flex-1 space-y-3 mb-6">
                   <div className="flex items-center gap-2 text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded w-fit">
                        <Mail className="w-3 h-3" />
                        {msg.email}
                   </div>
                  <div className="relative">
                     <MessageSquare className="w-4 h-4 text-gray-300 absolute -left-1 -top-1 opacity-20" />
                     <p className="text-sm text-gray-600 leading-relaxed pl-2 border-l-2 border-gray-100">
                        {msg.message}
                     </p>
                  </div>
                </div>

                {/* Card Footer / Actions */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3 mt-auto">
                  <a 
                    href={`mailto:${msg.email}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Reply
                  </a>
                  <button 
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Message"
                    onClick={() => alert("Delete functionality would go here needs ID: " + msg._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

