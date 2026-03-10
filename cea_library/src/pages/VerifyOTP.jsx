import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      navigate("/register");
    }
  }, [location, navigate]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const resend = async () => {
    if (timer > 0) return;

    try {
      const res = await fetch("http://localhost:5000/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("New OTP sent to your email!");
      setTimer(60);
    } catch (err) {
      alert(err.message);
    }
  };

  const verify = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("OTP must be 6 digits");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      /* SAVE AUTH DATA */

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      /* UPDATE NAVBAR */

      window.dispatchEvent(new Event("auth-change"));

      alert("Account verified successfully 🎉");

      navigate("/books");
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
          <ShieldCheck size={32} />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Verify Account
        </h2>

        <p className="text-gray-500 mb-6">Enter the OTP sent to</p>

        <p className="font-semibold text-gray-900 mb-8">{email}</p>

        <form onSubmit={verify} className="space-y-6">
          {/* OTP INPUT */}

          <input
            type="text"
            maxLength="6"
            placeholder="000000"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full border rounded-xl p-4 text-center text-3xl font-bold tracking-[0.4em] focus:outline-none focus:ring-2 focus:ring-[#0A2647]"
            required
          />

          {/* BUTTON */}

          <button
            disabled={loading}
            className="w-full bg-[#0A2647] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#061a33] transition flex items-center justify-center gap-2"
          >
            {loading ? (
              "Verifying..."
            ) : (
              <>
                Verify OTP <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* RESEND */}

        <div className="mt-8 text-sm text-gray-500">
          Didn't receive the code?{" "}
          <button
            type="button"
            className={`font-bold hover:underline ${timer > 0 ? "text-gray-400 cursor-not-allowed" : "text-[#0A2647]"}`}
            onClick={resend}
            disabled={timer > 0}
          >
            {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
