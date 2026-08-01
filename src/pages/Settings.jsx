import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const applyTheme = (theme) => {
  const root = document.documentElement;

  if (theme === "dark") {
    root.classList.add("dark");
  } else if (theme === "light") {
    root.classList.remove("dark");
  } else {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    root.classList.toggle("dark", media.matches);
  }
};

function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState({  
    branch: localStorage.getItem("pref_branch") || "CSE / IT",
    semester: localStorage.getItem("pref_semester") || "4th Sem",
    theme: localStorage.getItem("pref_theme") || "system",
    language: localStorage.getItem("pref_language") || "English",
    notifications: localStorage.getItem("pref_notifications") !== "false",
    studyReminder: localStorage.getItem("pref_studyReminder") || "off",
    quizDifficulty: localStorage.getItem("pref_quizDifficulty") || "medium",
    aiStyle: localStorage.getItem("pref_aiStyle") || "concise",
  });
useEffect(() => {
  applyTheme(prefs.theme);

  if (prefs.theme === "system") {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handler = (e) => {
      document.documentElement.classList.toggle("dark", e.matches);
    };

    media.addEventListener("change", handler);

    return () => media.removeEventListener("change", handler);
  }
}, [prefs.theme]);

  const savePrefs = () => {
    Object.entries(prefs).forEach(([k, v]) => localStorage.setItem(`pref_${k}`, v));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const update = (key, value) => {
  setPrefs((prev) => ({
    ...prev,
    [key]: value,
  }));

  if (key === "theme") {
    localStorage.setItem("pref_theme", value);
    applyTheme(value);
  }
};

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">Settings ⚙️</h1>
      <p className="text-gray-400 mt-2">Customize your EduGenie experience</p>

      {/* Profile */}
      <div className="mt-8 bg-white/5 border border-white/10 p-6 rounded-3xl">
        <h2 className="text-xl font-bold mb-6">👤 Profile</h2>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-2xl font-bold">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-xl font-bold">{user?.username}</p>
            <p className="text-gray-400 text-sm">Student Account</p>
          </div>
        </div>

        {/* Google Account */}
        <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔗</span>
            <div>
              <p className="font-semibold">Connect Google Account</p>
              <p className="text-gray-400 text-xs">Sync notes and progress across devices</p>
            </div>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-200 transition">
            Connect
          </button>
        </div>

        
      </div>

      {/* Appearance */}
      <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-3xl">
        <h2 className="text-xl font-bold mb-6">🎨 Appearance</h2>

        <div className="mb-5">
          <label className="text-gray-400 text-sm block mb-3">Theme</label>
          <div className="flex gap-3">
            {["dark", "light", "system"].map(t => (
              <button key={t} onClick={() => update("theme", t)}
                className={`flex-1 py-3 rounded-2xl font-semibold capitalize transition border ${
                  prefs.theme === t
                    ? "bg-purple-600 border-purple-600 text-white"
                    : "bg-white/5 border-white/10 text-gray-400 hover:border-purple-500"
                }`}>
                {t === "dark" ? "🌙 Dark" : t === "light" ? "☀️ Light" : "💻 System"}
              </button>
            ))}
          </div>
        </div>

  
      </div>

      {/* Academic */}
      <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-3xl">
        <h2 className="text-xl font-bold mb-6">🎓 Academic Preferences</h2>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-gray-400 text-sm block mb-2">Branch</label>
            <select value={prefs.branch} onChange={e => update("branch", e.target.value)}
              className="w-full bg-white/10 border border-white/10 rounded-2xl px-4 py-3 text-white outline-none focus:border-purple-500">
              {["CSE / IT", "Data Science", "Cyber Security", "ML / AI", "Other"].map(b => (
                <option key={b} value={b} className="bg-slate-900">{b}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-400 text-sm block mb-2">Semester</label>
            <select value={prefs.semester} onChange={e => update("semester", e.target.value)}
              className="w-full bg-white/10 border border-white/10 rounded-2xl px-4 py-3 text-white outline-none focus:border-purple-500">
              {["1st Sem", "2nd Sem", "3rd Sem", "4th Sem", "5th Sem", "6th Sem"].map(s => (
                <option key={s} value={s} className="bg-slate-900">{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-gray-400 text-sm block mb-3">Quiz Difficulty</label>
          <div className="flex gap-3">
            {["easy", "medium", "hard"].map(d => (
              <button key={d} onClick={() => update("quizDifficulty", d)}
                className={`flex-1 py-3 rounded-2xl font-semibold capitalize transition border ${
                  prefs.quizDifficulty === d
                    ? "bg-purple-600 border-purple-600 text-white"
                    : "bg-white/5 border-white/10 text-gray-400 hover:border-purple-500"
                }`}>
                {d === "easy" ? "🟢 Easy" : d === "medium" ? "🟡 Medium" : "🔴 Hard"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Preferences */}
      <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-3xl">
        <h2 className="text-xl font-bold mb-6">🤖 AI Preferences</h2>

        <div className="mb-5">
          <label className="text-gray-400 text-sm block mb-3">AI Response Style</label>
          <div className="flex gap-3">
            {[
              { key: "concise", label: "⚡ Concise" },
              { key: "detailed", label: "📖 Detailed" },
              { key: "topper", label: "🏆 Topper Mode" },
            ].map(s => (
              <button key={s.key} onClick={() => update("aiStyle", s.key)}
                className={`flex-1 py-3 rounded-2xl font-semibold transition border ${
                  prefs.aiStyle === s.key
                    ? "bg-purple-600 border-purple-600 text-white"
                    : "bg-white/5 border-white/10 text-gray-400 hover:border-purple-500"
                }`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
          <div>
            <p className="font-semibold">Study Reminders</p>
            <p className="text-gray-400 text-xs">Get notified to study daily</p>
          </div>
          <select value={prefs.studyReminder} onChange={e => update("studyReminder", e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-2 text-white outline-none focus:border-purple-500">
            {["off", "morning", "afternoon", "evening", "night"].map(t => (
              <option key={t} value={t} className="bg-slate-900 capitalize">{t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Notifications */}
      <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-3xl">
        <h2 className="text-xl font-bold mb-6">🔔 Notifications</h2>
        <div className="flex justify-between items-center">
          <div>
            <p className="font-semibold">Push Notifications</p>
            <p className="text-gray-400 text-xs">Quiz results, study tips, reminders</p>
          </div>
          <button onClick={() => update("notifications", !prefs.notifications)}
            className={`w-14 h-7 rounded-full transition-all relative ${prefs.notifications ? "bg-purple-600" : "bg-white/20"}`}>
            <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-all ${prefs.notifications ? "left-8" : "left-1"}`} />
          </button>
        </div>
      </div>

      {/* App Info */}
      <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-3xl">
        <h2 className="text-xl font-bold mb-4">ℹ️ App Info</h2>
        <div className="space-y-2 text-gray-400 text-sm">
          <p>App: <span className="text-white">EduGenie AI</span></p>
          <p>Version: <span className="text-white">1.0.0</span></p>
          <p>AI Model: <span className="text-white">Llama 3.1 (via Groq)</span></p>
          <p>Built for: <span className="text-white">4th Sem Engineering Students</span></p>
          <p>Branches: <span className="text-white">IT, DS, CSE, Cyber, ML</span></p>
        </div>
      </div>

      {/* Save + Logout */}
      <div className="mt-6 flex gap-4">
        <button onClick={savePrefs}
          className="flex-1 bg-purple-600 hover:bg-purple-700 py-4 rounded-2xl font-bold transition">
          {saved ? "✅ Saved!" : "💾 Save Settings"}
        </button>
        <button onClick={handleLogout}
          className="bg-red-500/20 border border-red-500/30 text-red-400 px-8 py-4 rounded-2xl font-bold hover:bg-red-500/30 transition">
          Logout
        </button>
      </div>

    </MainLayout>
  );
}

export default Settings;