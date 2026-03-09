import { NavLink, useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { useEffect, useState, useCallback } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const navClass = ({ isActive }) =>
    `hover:text-red-600 transition ${
      isActive ? "text-red-600 font-semibold" : "text-gray-900"
    }`;

  const syncUser = useCallback(() => {
    const raw = localStorage.getItem("user");

    if (!raw) {
      if (user) setUser(null); // Only update if changed
      return;
    }

    try {
      const userData = JSON.parse(raw);
      if (user?.email !== userData?.email) {
        setUser(userData); // Only update if different
      }
    } catch (e) {
      setUser(null);
    }
  }, [user?.email]);

  useEffect(() => {
    syncUser(); // Initial load

    const handleStorage = () => syncUser();
    const handleAuthChange = () => syncUser();

    window.addEventListener("storage", handleStorage);
    window.addEventListener("auth-change", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, [syncUser]); // Stable dependency

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-1 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-bold text-black-900">
          <NavLink to="/">
            <img src="/logo.jpeg" className="w-25" alt="College Logo" />
          </NavLink>
          <span className="serif">Library navigator</span>
        </div>

        <div className="hidden md:flex items-center gap-10 font-medium">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/books" className={navClass}>
            Books
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/profile")}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full"
              title={user.email || "Profile"}
            >
              <User size={18} />
              Profile
            </button>
            <button
              onClick={logout}
              className="text-sm text-red-600 font-semibold hover:underline"
            >
              Logout
            </button>
          </div>
        ) : (
          <NavLink to="/login">
            <button className="bg-black text-white px-6 py-2 rounded-full font-semibold">
              Login
            </button>
          </NavLink>
        )}
      </div>
    </nav>
  );
}
