import { useState } from "react";
import { MapPin, Phone, Mail, Send, Globe } from "lucide-react";
import Footer from "../components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      alert("Something went wrong. Please try again later.");
      console.error(error);
    }
  };


  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 🔵 Header (matches About / Home) */}
      <section className="bg-[#0A2647] text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className=" serif text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-blue-200 max-w-2xl mx-auto text-lg">
            Have questions about library membership or resources? Our team is
            here to help you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* 📍 Contact Info */}
          <div className="space-y-6">
            {[
              {
                icon: <MapPin size={24} />,
                title: "Our Location",
                content: (
                  <>
                    College of Engineering Adoor
                    <br />
                    Manakkala P.O, Adoor
                    <br />
                    Pathanamthitta, Kerala – 691551
                  </>
                ),
              },
              {
                icon: <Phone size={24} />,
                title: "Call Us",
                content: (
                  <>
                    Main Office: +91 4734 230640
                    <br />
                    Library Desk: +91 4734 231995
                  </>
                ),
              },
              {
                icon: <Mail size={24} />,
                title: "Email Support",
                content: (
                  <>
                    library@ceadoor.ihrd.ac.in
                    <br />
                    office@ceadoor.ihrd.ac.in
                  </>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-3xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)]
                  hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)]
                  hover:-translate-y-1 transition-all duration-300 flex gap-6"
              >
                <div className="w-12 h-12 bg-[#0A2647]/10 text-[#0A2647] rounded-xl flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1 text-lg">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}

            {/* 🌐 Websites */}
            <div className="bg-[#0A2647] text-white p-8 rounded-3xl shadow-xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Globe size={20} className="text-yellow-400" /> Official
                Websites
              </h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li>
                  <a
                    href="http://ceadoor.ihrd.ac.in"
                    target="_blank"
                    className="hover:text-yellow-400 transition underline"
                  >
                    ceadoor.ihrd.ac.in
                  </a>
                </li>
                <li>
                  <a
                    href="https://ihrd.ac.in"
                    target="_blank"
                    className="hover:text-yellow-400 transition underline"
                  >
                    ihrd.ac.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* ✉️ Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)] h-full">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-white-50 text-gray-900 rounded-full flex items-center justify-center mb-6">
                    <Send size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-slate-600">
                    We’ll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="input"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="input"
                    />
                  </div>

                  <input
                    required
                    type="text"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="input"
                  />

                  <textarea
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="input h-40 resize-none"
                  />

                  <button
                    type="submit"
                    className="w-full bg-[#0A2647] text-white py-4 rounded-xl font-bold text-lg
                      hover:bg-[#0A2647]/90 transition shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send size={22} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
}
