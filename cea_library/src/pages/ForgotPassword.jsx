import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const emailRegex = /^adr\d{2}(cs|me|ec|ee|ce)\d{3}@cea\.ac\.in$/;

  const requestOTP = async (e) => {
    e.preventDefault();

    if (!emailRegex.test(email)) {
      alert("Use valid college email like adr23cs001@cea.ac.in");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("OTP sent to your email!");
      navigate("/reset-password", { state: { email } });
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
          <Mail size={32} />
        </div>
        
        <h2 className="serif text-3xl font-bold text-gray-900 mb-2 font-serif">Forgot Password?</h2>
        <p className="text-gray-500 mb-8">
          Enter your email address and we'll send you an OTP to reset your password.
        </p>

        <form onSubmit={requestOTP} className="space-y-6">
          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              placeholder="student@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0A2647]/20 focus:border-[#0A2647] transition"
            />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-[#0A2647] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#061a33] transition flex items-center justify-center gap-2"
          >
            {loading ? "Sending..." : <>Send OTP <ArrowRight size={20} /></>}
          </button>
        </form>

        <div className="mt-8">
          <button 
            onClick={() => navigate("/login")}
            className="text-gray-500 font-bold hover:text-[#0A2647] transition"
          >
            Back to Login
          </button>
        </div>
      </motion.div>
    </div>
  );
}
