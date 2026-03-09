import { useEffect, useState } from "react";
import {
  BookOpen,
  User,
  Clock,
  CheckCircle,
  X,
  RefreshCw,
  CalendarCheck,
  Calendar,
  ArrowLeftRight,
} from "lucide-react";

export default function AdminBookings() {
  const API = "http://localhost:5000/api/bookings";
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [activeStatus, setActiveStatus] = useState("ALL");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await fetch(API, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        console.error("Failed to fetch bookings");
        return;
      }

      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Fetch error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const approveBooking = async (id) => {
    setActionLoading((prev) => ({ ...prev, [id]: true }));

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/${id}/approve`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        fetchBookings();
      } else {
        const errorData = await res.json();
        alert(`Failed: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error approving booking", err);
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  const rejectBooking = async (id) => {
    setActionLoading((prev) => ({ ...prev, [id]: true }));

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/${id}/reject`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        fetchBookings();
      } else {
        const errorData = await res.json();
        alert(`Failed: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error rejecting booking", err);
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  const assignReturnTime = async (id) => {
    const pickupTime = document.getElementById(`returnTime-${id}`)?.value;
    if (!pickupTime) {
      alert("Please select a return pickup time");
      return;
    }

    setActionLoading((prev) => ({ ...prev, [id]: true }));

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/${id}/assign-return-time`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pickupTime }),
      });

      if (res.ok) {
        fetchBookings();
      } else {
        const errorData = await res.json();
        alert(`Failed: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error assigning return time", err);
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  const confirmReturn = async (id) => {
    if (!confirm("Confirm book has been returned?")) return;

    setActionLoading((prev) => ({ ...prev, [id]: true }));

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/${id}/return`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        fetchBookings();
      } else {
        const errorData = await res.json();
        alert(`Failed: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error confirming return", err);
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  // Filter bookings based on active status
  const filteredBookings =
    activeStatus === "ALL"
      ? bookings
      : bookings.filter((booking) => booking.status === activeStatus);

  // Enhanced Status badge colors
  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "APPROVED":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "REJECTED":
        return "bg-rose-100 text-rose-700 border-rose-200";
      case "CANCELLED":
        return "bg-gray-100 text-gray-600 border-gray-200";
      case "RETURNED":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "RETURN_REQUESTED":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "RETURN_APPROVED":
        return "bg-indigo-100 text-indigo-700 border-indigo-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              <CalendarCheck className="w-8 h-8 text-indigo-600" />
              Booking Management
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              Complete lifecycle: Approve → Issue → Return → Restock
            </p>
          </div>
          <button
            onClick={fetchBookings}
            disabled={loading}
            className="p-2.5 text-gray-500 hover:text-indigo-600 bg-white border border-gray-200 hover:border-indigo-200 rounded-lg transition-all shadow-sm hover:shadow"
            title="Refresh Bookings"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {/* Enhanced Stats Overview - NOW WITH REJECTED & RETURNED */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4 mb-8">
          {/* Pending */}
          <div
            onClick={() => setActiveStatus("PENDING")}
            className={`bg-white p-4 rounded-xl border ${activeStatus === "PENDING" ? "border-amber-300 shadow-md" : "border-gray-100 shadow-sm"} cursor-pointer transition-all hover:shadow`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Pending
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {bookings.filter((b) => b.status === "PENDING").length}
            </p>
          </div>

          {/* Approved */}
          <div
            onClick={() => setActiveStatus("APPROVED")}
            className={`bg-white p-4 rounded-xl border ${activeStatus === "APPROVED" ? "border-emerald-300 shadow-md" : "border-gray-100 shadow-sm"} cursor-pointer transition-all hover:shadow`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Approved
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {bookings.filter((b) => b.status === "APPROVED").length}
            </p>
          </div>

          {/* Return Request */}
          <div
            onClick={() => setActiveStatus("RETURN_REQUESTED")}
            className={`bg-white p-4 rounded-xl border ${activeStatus === "RETURN_REQUESTED" ? "border-orange-300 shadow-md" : "border-gray-100 shadow-sm"} cursor-pointer transition-all hover:shadow`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Clock className="w-4 h-4 text-orange-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Return Req
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {bookings.filter((b) => b.status === "RETURN_REQUESTED").length}
            </p>
          </div>

          {/* Return Ready */}
          <div
            onClick={() => setActiveStatus("RETURN_APPROVED")}
            className={`bg-white p-4 rounded-xl border ${activeStatus === "RETURN_APPROVED" ? "border-indigo-300 shadow-md" : "border-gray-100 shadow-sm"} cursor-pointer transition-all hover:shadow`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <ArrowLeftRight className="w-4 h-4 text-indigo-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Return Ready
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {bookings.filter((b) => b.status === "RETURN_APPROVED").length}
            </p>
          </div>

          {/* NEW: Rejected */}
          <div
            onClick={() => setActiveStatus("REJECTED")}
            className={`bg-white p-4 rounded-xl border ${activeStatus === "REJECTED" ? "border-rose-300 shadow-md" : "border-gray-100 shadow-sm"} cursor-pointer transition-all hover:shadow`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-rose-50 rounded-lg">
                <X className="w-4 h-4 text-rose-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Rejected
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {bookings.filter((b) => b.status === "REJECTED").length}
            </p>
          </div>

          {/* NEW: Returned */}
          <div
            onClick={() => setActiveStatus("RETURNED")}
            className={`bg-white p-4 rounded-xl border ${activeStatus === "RETURNED" ? "border-blue-300 shadow-md" : "border-gray-100 shadow-sm"} cursor-pointer transition-all hover:shadow`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-50 rounded-lg">
                <CheckCircle className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Returned
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {bookings.filter((b) => b.status === "RETURNED").length}
            </p>
          </div>

          {/* Total */}
          <div
            onClick={() => setActiveStatus("ALL")}
            className={`bg-white p-4 rounded-xl border ${activeStatus === "ALL" ? "border-indigo-300 shadow-md" : "border-gray-100 shadow-sm"} cursor-pointer transition-all hover:shadow`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <BookOpen className="w-4 h-4 text-indigo-600" />
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                Total
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {bookings.length}
            </p>
          </div>
        </div>

        {/* Bookings Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white h-48 rounded-2xl border border-gray-100 animate-pulse"
              ></div>
            ))}
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-200 rounded-3xl bg-white text-gray-400">
            <BookOpen className="w-16 h-16 mb-4 opacity-20" />
            <h3 className="text-lg font-semibold text-gray-900">
              No{" "}
              {activeStatus === "ALL"
                ? "bookings"
                : activeStatus.replace(/_/g, " ")}{" "}
              bookings found
            </h3>
            <p>
              {activeStatus === "ALL"
                ? "New booking requests will appear here."
                : "Try another filter."}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Rest of your booking card remains EXACTLY the same */}
                {/* Card Header */}
                <div className="p-5 border-b border-gray-50 bg-gray-50/30">
                  <div className="flex justify-between items-start mb-2">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusColor(booking.status)}`}
                    >
                      {booking.status.replace(/_/g, " ")}
                    </span>
                    {booking.createdAt && (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  <h3
                    className="font-bold text-gray-900 text-lg line-clamp-2"
                    title={booking.book?.title}
                  >
                    {booking.book?.title || "Unknown Book Title"}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {booking.user?.name || "Unknown User"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {booking.user?.email || "No email provided"}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Requested:
                    </span>
                    <span className="font-medium text-gray-700">
                      {new Date(
                        booking.createdAt || Date.now(),
                      ).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Key Dates */}
                  {booking.pickupTime && (
                    <div className="bg-emerald-50 rounded-lg p-2 text-xs">
                      <span className="font-semibold text-emerald-700">
                        Pickup:
                      </span>{" "}
                      {new Date(booking.pickupTime).toLocaleDateString()}
                    </div>
                  )}
                  {booking.returnPickupTime && (
                    <div className="bg-indigo-50 rounded-lg p-2 text-xs">
                      <span className="font-semibold text-indigo-700">
                        Return:
                      </span>{" "}
                      {new Date(booking.returnPickupTime).toLocaleDateString()}
                    </div>
                  )}
                </div>

                {/* Card Footer (Dynamic Actions) */}
                <div className="p-4 pt-0 mt-auto border-t border-gray-50">
                  {booking.status === "PENDING" && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => approveBooking(booking._id)}
                        disabled={actionLoading[booking._id]}
                        className="flex-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-100 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                      >
                        {actionLoading[booking._id] ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => rejectBooking(booking._id)}
                        disabled={actionLoading[booking._id]}
                        className="flex-1 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-100 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                      >
                        {actionLoading[booking._id] ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <X className="w-4 h-4" />
                            Reject
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {booking.status === "RETURN_REQUESTED" && (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="date"
                          id={`returnTime-${booking._id}`}
                          defaultValue={
                            new Date(Date.now() + 24 * 60 * 60 * 1000)
                              .toISOString()
                              .split("T")[0]
                          }
                          className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                        <button
                          onClick={() => assignReturnTime(booking._id)}
                          disabled={actionLoading[booking._id]}
                          className="px-4 py-2.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100 rounded-xl text-sm font-bold flex items-center gap-2 transition-all disabled:opacity-50"
                        >
                          {actionLoading[booking._id] ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <CalendarCheck className="w-4 h-4" />
                              Assign Time
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 text-center">
                        Assign return pickup time for student
                      </p>
                    </div>
                  )}

                  {booking.status === "RETURN_APPROVED" && (
                    <div className="text-center space-y-2">
                      <div className="bg-indigo-50 p-2 rounded-xl">
                        <p className="text-sm font-semibold text-indigo-700">
                          Return scheduled:{" "}
                          {new Date(
                            booking.returnPickupTime,
                          ).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => confirmReturn(booking._id)}
                        disabled={actionLoading[booking._id]}
                        className="w-full bg-green-50 text-green-700 hover:bg-green-100 border border-green-100 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                      >
                        {actionLoading[booking._id] ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Confirm Returned
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
