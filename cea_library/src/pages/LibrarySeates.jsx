import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function LibrarySeats() {
  const [seats, setSeats] = useState([]);
  const [mySeat, setMySeat] = useState(null);
  const [scale, setScale] = useState(1);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userId = user.id || user._id; // Handle both id and _id
  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchSeats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/seats");
      setSeats(res.data);
      
      // Sync mySeat with reality from backend
      const mine = res.data.find(
        (s) => userId && String(s.occupiedBy) === String(userId)
      );
      if (mine) {
        setMySeat(mine.seatNumber);
      } else {
        setMySeat(null);
      }
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch seats:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeats();

    // Listen for real-time updates and sync state
    socket.on("seatUpdated", fetchSeats);
    socket.on("allSeatsReset", fetchSeats);

    return () => {
      socket.off("seatUpdated");
      socket.off("allSeatsReset");
    };
  }, []);

  const occupySeat = async (num) => {
    // 💡 Toggle behavior: if clicking my own seat, release it
    if (num === mySeat) {
      return leaveSeat();
    }

    try {
      await axios.post(
        "http://localhost:5000/api/seats/occupy",
        { seatNumber: num },
        { headers },
      );
      // fetchSeats() will be triggered by socket "seatUpdated"
    } catch (err) {
      alert(err.response?.data || "Failed to book seat");
    }
  };

  const leaveSeat = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/seats/leave",
        {},
        { headers },
      );
      setMySeat(null);
      // fetchSeats() will be triggered by socket "seatUpdated"
    } catch (err) {
      alert(err.response?.data || "Failed to release seat");
    }
  };

  const groupSeatsByTable = () => {
    const tables = [];
    const sortedSeats = [...seats].sort((a, b) => a.seatNumber - b.seatNumber);

    for (let i = 0; i < sortedSeats.length; i += 6) {
      const tableGroup = sortedSeats.slice(i, i + 6);
      tables.push({
        tableID: Math.floor(i / 6) + 1,
        topRow: tableGroup.slice(0, 3),
        bottomRow: tableGroup.slice(3, 6),
      });
    }
    return tables;
  };

  const Seat = ({ seat }) => {
    const isMySeat = seat.seatNumber === mySeat;
    const isOccupied = seat.status === "occupied" && !isMySeat;

    return (
      <button
        onClick={() => occupySeat(seat.seatNumber)}
        disabled={isOccupied}
        className={`
          w-9 h-9 text-[10px] rounded-md border transition-all flex items-center justify-center font-bold
          ${
            isMySeat
              ? "bg-[#1EA83C] border-[#1EA83C] text-white shadow-md scale-105"
              : isOccupied
                ? "bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed"
                : "bg-white border-gray-300 text-gray-600 hover:border-[#1EA83C] hover:text-[#1EA83C]"
          }
        `}
      >
        {String(seat.seatNumber).padStart(2, "0")}
      </button>
    );
  };

  const tables = groupSeatsByTable();

  if (loading) return null;

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-16 bg-white border-b flex items-center px-6 justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex flex-col">
          <h1 className="text-lg font-bold text-gray-800">
            Central Library Layout
          </h1>
          <span className="text-xs text-[#1EA83C] font-medium">
            ● System Live
          </span>
          <NavLink to="/profile" className="text-blue-500 text-xs font-bold hover:underline">← profile</NavLink>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-gray-400 uppercase font-bold">
            Vacant
          </p>
          <p className="text-xs font-semibold text-gray-700">
            {seats.filter((s) => s.status === "free").length} Seats Left
          </p>
        </div>
      </div>

      {/* Main Floor Plan */}
      <div className="flex-1 overflow-auto p-10 pb-40 no-scrollbar">
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto transition-transform duration-200 origin-top"
          style={{ transform: `scale(${scale})` }}
        >
          {tables.map((table) => (
            <div
              key={table.tableID}
              className="flex flex-col items-center group"
            >
              <span className="mb-4 text-[10px] font-bold text-gray-300 uppercase tracking-widest group-hover:text-gray-500 transition-colors">
                Workstation {table.tableID}
              </span>

              {/* Top Row of 3 Chairs */}
              <div className="flex gap-4 mb-2">
                {table.topRow.map((s) => (
                  <Seat key={s._id} seat={s} />
                ))}
              </div>

              {/* Central Table Visual */}
              <div className="w-48 h-12 bg-white border-2 border-gray-100 rounded-lg shadow-inner flex items-center justify-center relative">
                <div className="absolute inset-2 border border-dashed border-gray-100 rounded-sm"></div>
                <span className="text-[8px] text-gray-300 font-bold uppercase tracking-tighter">
                  Shared Workspace
                </span>
              </div>

              {/* Bottom Row of 3 Chairs */}
              <div className="flex gap-4 mt-2">
                {table.bottomRow.map((s) => (
                  <Seat key={s._id} seat={s} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center opacity-30">
          <div className="mx-auto w-32 h-1 bg-gray-300 rounded-full"></div>
          <p className="text-[9px] uppercase tracking-[0.4em] mt-2 font-black">
            Main Corridor
          </p>
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="fixed right-6 bottom-36 flex flex-col shadow-xl rounded-lg border bg-white overflow-hidden z-40">
        <button
          onClick={() => setScale((s) => Math.min(s + 0.1, 1.3))}
          className="p-3 hover:bg-gray-50 border-b"
        >
          +
        </button>
        <button
          onClick={() => setScale((s) => Math.max(s - 0.1, 0.7))}
          className="p-3 hover:bg-gray-50"
        >
          -
        </button>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white z-50 border-t shadow-[0_-10px_30px_rgba(0,0,0,0.05)] p-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          {mySeat ? (
            <>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase">
                  My Seat
                </p>
                <p className="text-xl font-black text-gray-800">
                  #{String(mySeat).padStart(2, "0")}
                </p>
              </div>
              <button
                onClick={leaveSeat}
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95"
              >
                Release Seat
              </button>
            </>
          ) : (
            <p className="w-full text-center text-gray-400 text-sm italic py-2">
              Select a seat to begin your study session
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
