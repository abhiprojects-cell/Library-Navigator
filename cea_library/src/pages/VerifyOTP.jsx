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

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    } else {
      navigate("/register");
    }
  }, [location, navigate]);

  const verify = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      window.dispatchEvent(new Event("auth-change"));
      alert("Account verified! You can now access your library.");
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
        <div className="w-16 h-16 bg-[#0A2647]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#0A2647]">
          <ShieldCheck size={32} />
        </div>
        
        <h2 className="serif text-3xl font-bold text-gray-900 mb-2 font-serif">Verify Account</h2>
        <p className="text-gray-500 mb-8">
          We've sent a 6-digit OTP to <span className="font-semibold text-gray-900">{email}</span>
        </p>

        <form onSubmit={verify} className="space-y-6">
          <div>
            <input
              type="text"
              maxLength="6"
              placeholder="0 0 0 0 0 0"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="input text-center text-3xl font-bold tracking-[0.5em]"
              required
            />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-[#0A2647] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#061a33] transition flex items-center justify-center gap-2"
          >
            {loading ? "Verifying..." : <>Verify OTP <ArrowRight size={20} /></>}
          </button>
        </form>

        <div className="mt-8 text-sm text-gray-500">
          Didn't receive code? <button className="text-[#0A2647] font-bold hover:underline">Resend OTP</button>
        </div>
      </motion.div>
    </div>
  );
}
