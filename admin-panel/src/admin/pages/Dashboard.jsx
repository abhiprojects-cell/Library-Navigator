import { useEffect, useState } from "react";
import { BookOpen, Users, Clock, MessageSquare, ArrowRight, LayoutDashboard, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({
    books: 0,
    bookings: 0,
    pending: 0,
    messages: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };

        // Fetch all required data in parallel
        const [booksRes, bookingsRes, messagesRes] = await Promise.all([
          fetch("http://localhost:5000/api/books"),
          fetch("http://localhost:5000/api/bookings", { headers }),
          fetch("http://localhost:5000/api/contact"),
        ]);

        const books = await booksRes.json();
        const bookings = await bookingsRes.json();
        const messages = await messagesRes.json();

        // Calculate stats
        setStats({
          books: Array.isArray(books) ? books.length : 0,
          bookings: Array.isArray(bookings) ? bookings.filter(b => b.status === "APPROVED").length : 0,
          pending: Array.isArray(bookings) ? bookings.filter(b => b.status === "PENDING").length : 0,
          messages: Array.isArray(messages) ? messages.length : 0,
        });

        // Get top 5 recent bookings
        if (Array.isArray(bookings)) {
            // Sort by date descending if not already, assume backend might not sort
            const sorted = [...bookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            setRecentBookings(sorted.slice(0, 5));
        }

      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    {
      label: "Total Books",
      value: stats.books,
      icon: BookOpen,
      color: "bg-indigo-50 text-indigo-600",
      link: "/books",
    },
    {
      label: "Active Bookings",
      value: stats.bookings,
      icon: Users,
      color: "bg-emerald-50 text-emerald-600",
      link: "/bookings",
    },
    {
      label: "Pending Requests",
      value: stats.pending,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
      link: "/bookings",
    },
    {
      label: "Total Messages",
      value: stats.messages,
      icon: MessageSquare,
      color: "bg-rose-50 text-rose-600",
      link: "/messages",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <LayoutDashboard className="w-8 h-8 text-indigo-600" />
            Dashboard Overview
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Welcome back! Here's what's happening in your library today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? [1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 h-32 animate-pulse">
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-gray-100 rounded-xl"></div>
                     <div className="space-y-2 flex-1">
                        <div className="h-4 bg-gray-100 rounded w-20"></div>
                        <div className="h-8 bg-gray-100 rounded w-16"></div>
                     </div>
                  </div>
                </div>
              ))
            : statCards.map((stat, index) => (
                <Link
                  key={index}
                  to={stat.link}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${stat.color} transition-transform group-hover:scale-110`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    {stat.label === "Pending Requests" && stat.value > 0 && (
                         <span className="flex h-3 w-3 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                        </span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                    <h3 className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                  </div>
                </Link>
              ))}
        </div>

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Bookings List */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-indigo-600" />
                        Recent Booking Activity
                    </h2>
                    <Link to="/bookings" className="text-sm text-indigo-600 font-medium hover:text-indigo-700 flex items-center gap-1">
                        View All <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
                
                <div className="divide-y divide-gray-100">
                    {loading ? (
                        <div className="p-6 text-center text-gray-400">Loading activity...</div>
                    ) : recentBookings.length === 0 ? (
                        <div className="p-12 text-center text-gray-400">
                             <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
                             No recent bookings found.
                        </div>
                    ) : (
                        recentBookings.map((booking) => (
                            <div key={booking._id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                                         {booking.user?.name?.[0] || "U"}
                                     </div>
                                     <div>
                                         <p className="text-sm font-semibold text-gray-900">
                                             {booking.user?.name || "Unknown User"} 
                                             <span className="text-gray-400 font-normal"> requested </span>
                                             {booking.book?.title}
                                         </p>
                                         <p className="text-xs text-gray-500">
                                             {new Date(booking.createdAt).toLocaleDateString()} • {new Date(booking.createdAt).toLocaleTimeString()}
                                         </p>
                                     </div>
                                </div>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                                    booking.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                    booking.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                    'bg-gray-50 text-gray-600 border-gray-200'
                                }`}>
                                    {booking.status}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Quick Actions (Optional Sidebar) */}
            <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="font-bold text-xl mb-2">Admin Quick Tips</h3>
                <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                    Review pending requests daily to ensure users get their books on time. Keep the library collection updated.
                </p>

                <div className="space-y-3">
                    <Link to="/books" className="block w-full py-3 px-4 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors backdrop-blur-sm border border-white/10 flex items-center justify-between group">
                        Add New Book
                        <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </Link>
                    <Link to="/creative" className="block w-full py-3 px-4 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors backdrop-blur-sm border border-white/10 flex items-center justify-between group">
                        Upload Creative
                        <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

