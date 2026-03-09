import { useState, useEffect } from "react";
import axios from "axios";
import {
  Video,
  Trash2,
  Loader2,
  Plus,
  ExternalLink,
  FileVideo,
  Youtube,
  Image as ImageIcon,
  UploadCloud,
  X,
} from "lucide-react";

const API = "http://localhost:5000/api/creative";

export default function AdminCreative() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mediaType, setMediaType] = useState("youtube");
  const [mediaFile, setMediaFile] = useState(null);
  const [mediaUrl, setMediaUrl] = useState("");
  const [preview, setPreview] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchData = async () => {
    setFetching(true);
    try {
      const res = await axios.get(API);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const upload = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("type", mediaType);

    if (mediaType === "youtube") {
      formData.append("url", mediaUrl);
    } else {
      if (!mediaFile) {
        alert("Please select a file");
        setLoading(false);
        return;
      }
      formData.append("media", mediaFile);
    }

    try {
      await axios.post(API, formData);
      resetForm();
      fetchData();
    } catch (err) {
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setMediaType("youtube");
    setMediaFile(null);
    setMediaUrl("");
    setPreview("");
  };

  const del = async (id) => {
    if (!window.confirm("Delete this creative?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMediaFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const getYouTubeID = (url) => {
    if (!url) return null;
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Creative Studio
            </h1>
            <p className="text-gray-500 mt-1">
              Manage your digital assets and gallery content.
            </p>
          </div>
          <div className="bg-white px-4 py-2 rounded-full shadow-sm border text-sm font-medium text-gray-600">
            {items.length} Items Published
          </div>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT: UPLOAD FORM */}
          <div className="lg:col-span-1">
            <form
              onSubmit={upload}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-8"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" /> New Creative
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                  </label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="E.g. Summer Campaign 2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="Brief overview..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Media Type
                  </label>
                  <div className="grid grid-cols-3 gap-2 p-1 bg-gray-100 rounded-xl">
                    {["image", "video", "youtube"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setMediaType(t);
                          setPreview("");
                          setMediaFile(null);
                        }}
                        className={`py-2 text-xs font-bold uppercase rounded-lg transition-all ${
                          mediaType === t
                            ? "bg-white text-indigo-600 shadow-sm"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  {mediaType === "youtube" ? (
                    <input
                      placeholder="Paste YouTube Link"
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  ) : (
                    <div className="relative border-2 border-dashed border-gray-200 rounded-xl p-4 hover:border-indigo-400 transition-colors">
                      <input
                        type="file"
                        onChange={handleMediaChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="text-center">
                        <UploadCloud className="w-8 h-8 mx-auto text-gray-400" />
                        <p className="text-sm text-gray-500 mt-2">
                          Click or drag to upload
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {preview && (
                  <div className="relative mt-4 group">
                    <button
                      onClick={() => {
                        setPreview("");
                        setMediaFile(null);
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {mediaType === "image" ? (
                      <img
                        src={preview}
                        className="w-full h-40 object-cover rounded-xl"
                        alt="Preview"
                      />
                    ) : (
                      <video
                        src={preview}
                        className="w-full h-40 object-cover rounded-xl"
                        muted
                        autoPlay
                        loop
                      />
                    )}
                  </div>
                )}

                <button
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Publish Creative"
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT: ITEMS GRID */}
          <div className="lg:col-span-2">
            {fetching ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <Loader2 className="w-10 h-10 animate-spin mb-4" />
                <p>Syncing gallery...</p>
              </div>
            ) : items.length === 0 ? (
              <div className="bg-white border border-dashed rounded-2xl h-64 flex flex-col items-center justify-center text-gray-400">
                <p>No creatives found. Start by uploading one!</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {items.map((item) => (
                  <div
                    key={item._id}
                    className="bg-white group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
                  >
                    <div className="relative">
                      {/* Media Display */}
                      {item.type === "image" && (
                        <img
                          src={item.url}
                          className="w-full h-48 object-cover"
                          alt={item.title}
                        />
                      )}
                      {item.type === "video" && (
                        <video
                          src={item.url}
                          className="w-full h-48 object-cover"
                          muted
                          onMouseOver={(e) => e.target.play()}
                          onMouseOut={(e) => e.target.pause()}
                        />
                      )}
                      {item.type === "youtube" && (
                        <img
                          src={`https://img.youtube.com/vi/${getYouTubeID(item.url)}/hqdefault.jpg`}
                          className="w-full h-48 object-cover"
                          alt={item.title}
                        />
                      )}

                      {/* Overlay Badge */}
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                        {item.type === "youtube" && (
                          <Youtube className="w-3 h-3 text-red-600" />
                        )}
                        {item.type === "video" && (
                          <FileVideo className="w-3 h-3 text-blue-600" />
                        )}
                        {item.type === "image" && (
                          <ImageIcon className="w-3 h-3 text-green-600" />
                        )}
                        {item.type}
                      </div>

                      {/* Delete Action */}
                      <button
                        onClick={() => del(item._id)}
                        className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2 h-10">
                        {item.description}
                      </p>

                      <div className="mt-4 pt-4 border-t flex justify-between items-center">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold flex items-center gap-1"
                        >
                          View Source <ExternalLink className="w-3 h-3" />
                        </a>
                        <span className="text-[10px] text-gray-400 font-medium italic">
                          ID: {item._id.slice(-6)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
