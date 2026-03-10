import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const emailRegex = /^adr\d{2}(cs|me|ec|ee|ce)\d{3}@cea\.ac\.in$/;

  const submit = async (e) => {
    e.preventDefault();

    if (!emailRegex.test(email)) {
      alert("Use valid college email like adr23cs001@cea.ac.in");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      /* SAVE AUTH */

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      /* UPDATE NAVBAR */

      window.dispatchEvent(new Event("auth-change"));

      navigate("/books");
    } catch (err) {
      if (err.message.toLowerCase().includes("verify")) {
        alert("Please verify OTP first");

        navigate("/verify-otp", {
          state: { email },
        });
      } else {
        alert(err.message);
      }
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
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570')] opacity-20 bg-cover bg-center"></div>

          <div className="relative z-10 text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>

            <p className="text-blue-200 text-lg">
              Login to access books, seat booking and community chat.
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
              Member Login
            </h2>

            <p className="text-gray-500">Enter your credentials</p>
          </div>

          <form onSubmit={submit} className="space-y-6">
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

            {/* PASSWORD */}

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-xs text-[#0A2647] font-bold hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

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
                "Signing in..."
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* REGISTER LINK */}

          <div className="mt-8 text-center text-gray-600">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-[#0A2647] font-bold cursor-pointer hover:underline"
            >
              Create Account
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
