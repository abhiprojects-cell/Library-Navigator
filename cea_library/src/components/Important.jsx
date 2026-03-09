import { useEffect, useState } from "react";
import axios from "axios";

export default function NoticeBar() {
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    const fetchNotice = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/important-message"
        );
        setNotice(res.data);
      } catch (error) {
        console.error("Failed to fetch notice", error);
      }
    };

    fetchNotice();
  }, []);

  // Default fallback message
  const defaultNotice = {
    title: "Welcome",
    message: "Welcome to Our Library — your gateway to knowledge and learning.",
  };

  const activeNotice = notice || defaultNotice;

  return (
    <div className="w-full bg-blue-50 border-b border-blue-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-2 relative">
        <div className=" serif whitespace-nowrap animate-marquee text-blue-900 font-medium">
          📢 <strong>{activeNotice.title}:</strong> {activeNotice.message}
        </div>
      </div>
    </div>
  );
}
