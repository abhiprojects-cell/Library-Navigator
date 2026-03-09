import { useEffect, useState, useRef, useCallback } from "react";
import Footer from "../components/Footer";
import axios from "axios";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  VolumeX,
  Volume2,
  Pause,
  Grid,
  Layers,
  X,
} from "lucide-react";

const API = "http://localhost:5000/api/creative";

export default function CreativeCinema() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const videoRefs = useRef([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get(API);
        setItems(res.data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const togglePlayPause = useCallback(() => {
    const activeVideo = videoRefs.current[currentIndex];
    if (activeVideo) {
      if (isPlaying) activeVideo.pause();
      else activeVideo.play().catch(() => {});
      setIsPlaying(!isPlaying);
    }
  }, [currentIndex, isPlaying]);

  useEffect(() => {
    videoRefs.current.forEach((ref, index) => {
      if (ref) {
        if (index === currentIndex) {
          if (isPlaying) ref.play().catch(() => {});
          else ref.pause();
          ref.muted = isMuted;
        } else {
          ref.pause();
          ref.currentTime = 0;
        }
      }
    });
  }, [currentIndex, isPlaying, isMuted]);

  const getYoutubeId = (url) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
    const match = url?.match(regExp);
    return match && match[2].length === 11 ? match[2] : "";
  };

  if (loading)
    return (
      <div className="h-screen bg-white flex items-center justify-center font-bold text-[#001f3f]">
        LOADING...
      </div>
    );

  const currentItem = items[currentIndex];

  return (
    <>
      <div className="h-screen bg-[#FDFDFD] text-slate-800 overflow-hidden flex flex-col font-sans">
        {/* --- TOP NAV: Center Title Implementation --- */}
        <header className="z-30 px-8 py-5 grid grid-cols-3 items-center bg-white/80 backdrop-blur-md border-b border-slate-100">
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-[#001f3f] p-2.5 rounded-xl text-white shadow-lg shadow-blue-900/20">
              <Layers size={20} />
            </div>
          </div>

          {/* Center: Title */}
          <div className="flex justify-center">
            <h1 className="text-lg font-bold tracking-tight text-[#001f3f] text-center uppercase">
              {currentItem?.title}
            </h1>
          </div>

          {/* Right: Archive Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowSidebar(true)}
              className="p-2.5 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-slate-100 transition-all flex items-center gap-2 text-sm font-semibold text-[#001f3f]"
            >
              <Grid size={18} /> <span>Archive</span>
            </button>
          </div>
        </header>

        <div className="flex-grow flex relative overflow-hidden">
          {/* --- MAIN VIEWER --- */}
          <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 relative">
            <div className="relative w-full h-full max-w-6xl flex items-center justify-center group">
              <div className="relative max-w-full max-h-full shadow-[0_30px_60px_-15px_rgba(0,31,63,0.3)] rounded-[2rem] overflow-hidden bg-black flex items-center justify-center transition-all duration-500 ring-4 ring-[#001f3f]/5">
                {currentItem?.type === "image" && (
                  <img
                    src={currentItem.url}
                    className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
                    alt={currentItem.title}
                  />
                )}

                {currentItem?.type === "video" && (
                  <video
                    ref={(el) => (videoRefs.current[currentIndex] = el)}
                    src={currentItem.url}
                    className="max-w-full max-h-[80vh] w-auto h-auto"
                    playsInline
                  />
                )}

                {currentItem?.type === "youtube" && (
                  <div className="w-[80vw] aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${getYoutubeId(currentItem.url)}?autoplay=1&mute=${isMuted ? 1 : 0}`}
                      className="w-full h-full"
                      allow="autoplay; fullscreen"
                    />
                  </div>
                )}

                {/* Float Right Controls */}
                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl text-[#001f3f] hover:bg-[#001f3f] hover:text-white transition-all duration-300"
                  >
                    {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
                  </button>
                  <button className="p-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl text-[#001f3f] hover:bg-[#001f3f] hover:text-white transition-all duration-300">
                    <Maximize2 size={22} />
                  </button>
                </div>
              </div>

              {/* Nav Arrows */}
              <button
                onClick={() =>
                  setCurrentIndex(
                    (prev) => (prev - 1 + items.length) % items.length,
                  )
                }
                className="absolute left-4 p-5 bg-white shadow-xl rounded-[1.5rem] text-[#001f3f] hover:bg-[#001f3f] hover:text-white transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() =>
                  setCurrentIndex((prev) => (prev + 1) % items.length)
                }
                className="absolute right-4 p-5 bg-white shadow-xl rounded-[1.5rem] text-[#001f3f] hover:bg-[#001f3f] hover:text-white transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* MAIN PLAY BUTTON */}
            <div className="mt-8">
              <button
                onClick={togglePlayPause}
                className="w-20 h-20 flex items-center justify-center bg-[#001f3f] text-white rounded-[2rem] shadow-2xl shadow-blue-900/40 hover:scale-110 active:scale-95 transition-all duration-300"
              >
                {isPlaying ? (
                  <Pause size={32} />
                ) : (
                  <Play size={32} fill="currentColor" />
                )}
              </button>
            </div>
          </main>

          {/* --- SIDEBAR --- */}
          <aside
            className={`fixed inset-y-0 right-0 z-50 w-85 bg-white border-l border-slate-100 transition-transform duration-500 ease-in-out transform shadow-2xl ${showSidebar ? "translate-x-0" : "translate-x-full"}`}
          >
            <div className="p-8 flex justify-between items-center border-b border-slate-50">
              <span className="font-bold text-[#001f3f] uppercase text-xs tracking-widest">
                Collection
              </span>
              <button
                onClick={() => setShowSidebar(false)}
                className="p-2 hover:bg-slate-100 rounded-full text-[#001f3f] transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto h-full space-y-6 pb-28">
              {items.map((item, idx) => (
                <div
                  key={item._id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`group cursor-pointer rounded-3xl overflow-hidden border-2 transition-all duration-300 ${idx === currentIndex ? "border-[#001f3f] bg-slate-50 scale-[1.02]" : "border-transparent hover:bg-slate-50"}`}
                >
                  <div className="aspect-video bg-slate-100 overflow-hidden m-2 rounded-2xl">
                    {item.type === "youtube" && (
                      <img
                        src={`https://img.youtube.com/vi/${getYoutubeId(item.url)}/mqdefault.jpg`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                    {item.type === "image" && (
                      <img
                        src={item.url}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <div
                    className={`p-4 pt-0 text-sm font-bold truncate ${idx === currentIndex ? "text-[#001f3f]" : "text-slate-500"}`}
                  >
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* --- PROGRESS BAR --- */}
        <footer className="h-2.5 bg-slate-100 w-full relative">
          <div
            className="h-full bg-[#ec1148] transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(0,31,63,0.4)]"
            style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
          />
        </footer>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}
