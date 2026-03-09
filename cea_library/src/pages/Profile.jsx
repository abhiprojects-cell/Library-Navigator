import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  User,
  BookOpen,
  Clock,
  CheckCircle,
  X,
  ArrowLeftRight,
  CalendarCheck,
  RefreshCw,
  Palette,
  Armchair,
  MessageSquare,
  LogOut,
  ChevronRight,
} from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [activeTab, setActiveTab] = useState("all");
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const bookingsRes = await fetch(
        "http://localhost:5000/api/bookings/user",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (bookingsRes.ok) {
        const bookingsData = await bookingsRes.json();
        setBookings(bookingsData);
      }
      
      const localUser = JSON.parse(localStorage.getItem("user"));
      setUser(localUser);

      setLoading(false);
    } catch (err) {
      console.error("Failed to load profile data", err);
      setLoading(false);
    }
  };

  const filterBookings = (allBookings, tab) => {
    switch (tab) {
      case "active":
        return allBookings.filter((b) =>
          ["APPROVED", "RETURN_APPROVED"].includes(b.status),
        );
      case "pending":
        return allBookings.filter((b) =>
          ["PENDING", "RETURN_REQUESTED"].includes(b.status),
        );
      case "completed":
        return allBookings.filter((b) => b.status === "RETURNED");
      case "cancelled":
        return allBookings.filter(
          (b) => b.status === "CANCELLED" || b.status === "REJECTED",
        );
      default:
        return allBookings;
    }
  };

  const filteredBookings = filterBookings(bookings, activeTab);

  const cancelBooking = async (bookingId) => {
    if (!confirm("Cancel this booking request?")) return;
    setActionLoading((prev) => ({ ...prev, [bookingId]: true }));
    const token = localStorage.getItem("token");
    const res = await fetch(
      `http://localhost:5000/api/bookings/${bookingId}/cancel`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );
    setActionLoading((prev) => ({ ...prev, [bookingId]: false }));
    if (res.ok) fetchUserData();
  };

  const requestReturn = async (bookingId) => {
    if (!confirm("Request to return this book? Admin will assign pickup time."))
      return;
    setActionLoading((prev) => ({ ...prev, [bookingId]: true }));
    const token = localStorage.getItem("token");
    const res = await fetch(
      `http://localhost:5000/api/bookings/${bookingId}/return-request`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );
    setActionLoading((prev) => ({ ...prev, [bookingId]: false }));
    if (res.ok) fetchUserData();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="w-12 h-12 text-blue-600 animate-spin" />
          <p className="text-gray-600 font-medium">
            Loading your library universe...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-tr from-[#0A2647] to-blue-500 rounded-3xl flex items-center justify-center shadow-2xl">
              <User className="w-10 h-10 md:w-12 md:h-12 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                Library <span className="text-blue-600">profile</span>
              </h1>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                <p className="text-slate-500 font-medium">
                  {user?.name || "Member"}
                </p>
                {user?.collegeId && (
                  <p className="text-blue-500 font-bold text-sm bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-100">
                    ID: {user.collegeId}
                  </p>
                )}
                {user?.mobile && (
                  <p className="text-slate-400 font-medium text-sm">
                    {user.mobile}
                  </p>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all shadow-sm"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* NEW ACTION BUTTONS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              label: "Creative Space",
              path: "/creative",
              icon: Palette,
              color: "from-purple-500 to-indigo-600",
              desc: "Explore community art & crafts",
            },
            {
              label: "Seat Booking",
              path: "/seats",
              icon: Armchair,
              color: "from-blue-500 to-cyan-600",
              desc: "Reserve your study spot",
            },
            {
              label:"community chat",
              path: "/chat",
              icon: MessageSquare,
              color: "from-emerald-500 to-teal-600",
             
            },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="group relative overflow-hidden bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all text-left"
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform`}
              >
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.label}</h3>
              <p className="text-slate-500 text-sm mb-4">{item.desc}</p>
              <div className="flex items-center text-blue-600 font-bold text-xs uppercase tracking-wider">
                Explore Now{" "}
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            {
              label: "Total",
              count: bookings.length,
              icon: BookOpen,
              color: "blue",
            },
            {
              label: "Active",
              count: bookings.filter((b) =>
                ["APPROVED", "RETURN_APPROVED"].includes(b.status),
              ).length,
              icon: CalendarCheck,
              color: "emerald",
            },
            {
              label: "Pending",
              count: bookings.filter((b) =>
                ["PENDING", "RETURN_REQUESTED"].includes(b.status),
              ).length,
              icon: Clock,
              color: "amber",
            },
            {
              label: "Returned",
              count: bookings.filter((b) => b.status === "RETURNED").length,
              icon: CheckCircle,
              color: "indigo",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
            >
              <stat.icon className={`w-6 h-6 text-${stat.color}-500 mb-2`} />
              <p className="text-2xl font-black text-slate-900">{stat.count}</p>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          {/* Tabs Navigation */}
          <div className="flex overflow-x-auto p-3 bg-slate-50/50 border-b border-slate-100 no-scrollbar">
            {[
              { id: "all", label: "All Items", icon: BookOpen },
              { id: "active", label: "On Loan", icon: BookOpen },
              { id: "pending", label: "Waitlist", icon: Clock },
              { id: "completed", label: "History", icon: CheckCircle },
              { id: "cancelled", label: "Cancelled", icon: X },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Bookings List */}
          <div className="p-6 md:p-10">
            {filteredBookings.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-10 h-10 text-slate-200" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  No records found
                </h3>
                <p className="text-slate-500 mb-8">
                  Ready to start your next adventure?
                </p>
                <button
                  onClick={() => navigate("/books")}
                  className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                >
                  Browse Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filteredBookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="group bg-white border border-slate-100 rounded-3xl p-6 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all flex flex-col md:flex-row gap-6"
                  >
                    <div className="w-24 h-36 bg-slate-100 rounded-2xl overflow-hidden shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform">
                      <img
                        src={`https://covers.openlibrary.org/b/id/${booking.book?.openLibraryId || "works"}-M.jpg`}
                        alt={booking.book?.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/150?text=Book";
                        }}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                            {booking.book?.title || "Unknown Book"}
                          </h3>
                          <p className="text-slate-500 font-medium">
                            {booking.book?.author || "Unknown Author"}
                          </p>
                        </div>
                        <span
                          className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                            ["APPROVED", "RETURN_APPROVED"].includes(
                              booking.status,
                            )
                              ? "bg-emerald-50 text-emerald-600"
                              : ["PENDING", "RETURN_REQUESTED"].includes(
                                    booking.status,
                                  )
                                ? "bg-amber-50 text-amber-600"
                                : booking.status === "RETURNED"
                                  ? "bg-blue-50 text-blue-600"
                                  : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {booking.status.replace(/_/g, " ")}
                        </span>
                      </div>

                      {/* Info Chips */}
                      <div className="flex flex-wrap gap-4 mt-4 text-xs font-bold text-slate-400">
                        {booking.takenDate && (
                          <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg">
                            <CalendarCheck className="w-3.5 h-3.5" /> Taken:{" "}
                            {new Date(booking.takenDate).toLocaleDateString()}
                          </div>
                        )}
                        {booking.returnDate && (
                          <div
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${booking.fineInfo?.fine > 0 ? "bg-red-50 text-red-500" : "bg-slate-50"}`}
                          >
                            <Clock className="w-3.5 h-3.5" /> Due:{" "}
                            {new Date(booking.returnDate).toLocaleDateString()}
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-6 flex gap-3">
                        {booking.status === "PENDING" && (
                          <button
                            onClick={() => cancelBooking(booking._id)}
                            className="bg-red-50 text-red-600 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-red-100 transition-all flex items-center gap-2"
                          >
                            <X className="w-4 h-4" /> Cancel Request
                          </button>
                        )}
                        {booking.status === "APPROVED" && (
                          <button
                            onClick={() => requestReturn(booking._id)}
                            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 flex items-center gap-2"
                          >
                            <ArrowLeftRight className="w-4 h-4" /> Request
                            Return
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation Shortcut */}
        <div className="mt-12 text-center">
          <button
            onClick={() => navigate("/books")}
            className="inline-flex items-center gap-2 text-slate-400 font-bold hover:text-blue-600 transition-colors"
          >
            Need more books?{" "}
            <span className="underline underline-offset-4">
              Go to Marketplace
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
