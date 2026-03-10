import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { KeyRound, ArrowRight } from "lucide-react";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /* LOAD EMAIL FROM PREVIOUS PAGE */

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      navigate("/forgot-password");
    }
  }, [location, navigate]);

  const reset = async (e) => {
    e.preventDefault();

    /* OTP VALIDATION */

    if (otp.length !== 6) {
      alert("OTP must be 6 digits");
      return;
    }

    /* PASSWORD VALIDATION */

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Password reset successful 🎉");

      navigate("/login");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-slate-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center"
      >
        {/* ICON */}

        <div className="w-16 h-16 bg-[#0A2647]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#0A2647]">
          <KeyRound size={32} />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Reset Password
        </h2>

        <p className="text-gray-500 mb-8">
          Enter the OTP sent to your email and choose a new password.
        </p>

        <form onSubmit={reset} className="space-y-6 text-left">
          {/* EMAIL */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              value={email}
              disabled
              className="w-full border rounded-xl p-3 bg-gray-100"
            />
          </div>

          {/* OTP */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              OTP Code
            </label>

            <input
              type="text"
              maxLength="6"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0A2647]"
              required
            />
          </div>

          {/* PASSWORD */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0A2647]"
              required
            />
          </div>

          {/* BUTTON */}

          <button
            disabled={loading}
            className="w-full bg-[#0A2647] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#061a33] transition flex items-center justify-center gap-2"
          >
            {loading ? (
              "Resetting..."
            ) : (
              <>
                Update Password <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
