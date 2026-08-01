import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import axios from "axios";
import { FaCloudUploadAlt, FaFileAlt, FaCheckCircle, FaSpinner } from "react-icons/fa";

function UploadNotes() {
  const [uploadType, setUploadType] = useState("notes"); // 'notes' or 'blueprint'
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
      setSuccessMessage("");
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a document first.");

    setLoading(true);
    setSummary("");
    
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", uploadType);

    try {
      // Points cleanly directly to your python app.py gateway
      const res = await axios.post("http://127.0.0.1:5000/upload-class-notes", formData);
      setSummary(res.data.summary || "Document parsed and structured successfully.");
      setSuccessMessage(`Uploaded: ${file.name}`);
    } catch (err) {
      setSummary("Error processing document metrics. Check backend server logs.");
    }
    setLoading(false);
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header Block */}
        <h1 className="text-4xl font-bold text-white tracking-tight">Upload Center</h1>
        <p className="text-gray-400 mt-2">Supply course documents or syllabus structures — EduGenie structures the rest.</p>

        {/* Premium Segmented Mode Selector Controller */}
        <div className="mt-8 flex justify-start">
          <div className="bg-black/40 p-1.5 rounded-2xl border border-white/[0.08] flex gap-1">
            <button
              type="button"
              onClick={() => setUploadType("notes")}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                uploadType === "notes"
                  ? "bg-purple-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              📚 Study Notes Module
            </button>
            <button
              type="button"
              onClick={() => setUploadType("blueprint")}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                uploadType === "blueprint"
                  ? "bg-purple-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              📋 Question Bank Blueprint
            </button>
          </div>
        </div>

        {/* Dynamic Drag-Drop Upload Area Form */}
        <form onSubmit={handleUploadSubmit} className="mt-6">
          <div className="border-2 border-dashed border-white/10 rounded-3xl bg-white/[0.02] p-10 text-center flex flex-col items-center justify-center min-h-[300px] transition hover:border-purple-500/40">
            <div className="p-4 bg-purple-600/10 rounded-2xl text-purple-400 mb-4 animate-pulse">
              <FaCloudUploadAlt size={40} />
            </div>
            
            <h3 className="text-xl font-semibold text-white">Upload Your Material</h3>
            <p className="text-xs text-gray-500 mt-1 mb-6">PDF, TXT source layouts supported</p>

            <input
              type="file"
              id="globalFileDrop"
              className="hidden"
              onChange={handleFileChange}
              accept=".pdf,.txt"
            />
            
            <label
              htmlFor="globalFileDrop"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition shadow-md"
            >
              Choose Target File
            </label>

            {/* Structured Info Message Display Feedback loops */}
            {file && (
              <div className="mt-5 flex items-center gap-2 text-xs font-mono text-green-400 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-xl">
                <FaCheckCircle /> {file.name}
              </div>
            )}
          </div>

          {/* Core Processing Action Trigger Button */}
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading || !file}
              className="w-full sm:w-auto bg-white text-slate-900 hover:bg-purple-600 hover:text-white disabled:bg-white/10 disabled:text-gray-500 font-bold px-8 py-3 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" /> Distilling Content Architecture...
                </>
              ) : (
                "Analyze Document"
              )}
            </button>
          </div>
        </form>

        {/* AI Output Summary Block Section */}
        {summary && (
          <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-purple-400 border-b border-white/5 pb-3 mb-4">
              <FaFileAlt />
              <h3 className="font-bold text-sm tracking-wide uppercase">AI Summary Intelligence Matrix</h3>
            </div>
            <div className="space-y-3">
              {summary.split("\n").map((line, i) => {
                const cleanLine = line.trim();
                if (!cleanLine) return <div key={i} className="h-2" />;
                return (
                  <p key={i} className="text-gray-300 text-sm leading-7 text-justify">
                    {cleanLine}
                  </p>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default UploadNotes;