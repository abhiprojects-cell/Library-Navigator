import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /* CEA EMAIL VALIDATION */

  const emailRegex = /^adr\d{2}(cs|me|ec|ee|ce)\d{3}@cea\.ac\.in$/;

  const register = async (e) => {
    e.preventDefault();

    if (!emailRegex.test(email)) {
      alert("Use college email like adr23cs001@cea.ac.in");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          mobile,
          collegeId,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("OTP sent to your email 📧");

      navigate("/verify-otp", {
        state: { email },
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-slate-50 p-4">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[600px]">
        {/* LEFT SIDE */}

        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex flex-col justify-center items-center w-1/2 bg-[#0A2647] text-white p-12 relative"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')] opacity-20 bg-cover bg-center"></div>

          <div className="relative z-10 text-center">
            <h1 className="text-4xl font-bold mb-4">Join Library Navigator</h1>

            <p className="text-blue-200 text-lg">
              Access books, reserve seats, join discussions and explore creative
              works.
            </p>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center"
        >
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Create Account
            </h2>

            <p className="text-gray-500">
              Sign up using your CEA college email
            </p>
          </div>

          <form onSubmit={register} className="space-y-6">
            {/* NAME */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>

              <input
                placeholder="Abhijith S"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0A2647]"
                required
              />
            </div>

            {/* EMAIL */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                College Email
              </label>

              <input
                type="email"
                placeholder="adr23cs001@cea.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0A2647]"
                required
              />
            </div>

            {/* MOBILE + COLLEGE ID */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number
                </label>

                <input
                  placeholder="+91 9876543210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0A2647]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  College ID
                </label>

                <input
                  placeholder="CEA-2024-XXX"
                  value={collegeId}
                  onChange={(e) => setCollegeId(e.target.value)}
                  className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#0A2647]"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                "Creating Account..."
              ) : (
                <>
                  Sign Up <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* LOGIN LINK */}

          <div className="mt-8 text-center text-gray-600">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-[#0A2647] font-bold cursor-pointer hover:underline"
            >
              Log In
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
