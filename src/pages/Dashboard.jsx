import { useEffect, useState, useRef } from "react";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getAllStats, trackPageVisit, trackTimeSpent } from "../context/StatsContext";
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, PointElement, LineElement, BarElement,
} from "chart.js";
import { Pie, Line, Bar } from "react-chartjs-2";
import { 
  FaRocket, 
  FaLightbulb, 
  FaClock, 
  FaBookOpen, 
  FaCommentDots, 
  FaExclamationTriangle,
  FaGraduationCap,
  FaSignOutAlt
} from "react-icons/fa";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement);

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const sessionStartTimeRef = useRef(Date.now());

  useEffect(() => {
    trackPageVisit("dashboard");
    sessionStartTimeRef.current = Date.now();

    const s = getAllStats();
    setStats(s);

    return () => {
      const seconds = Math.round((Date.now() - sessionStartTimeRef.current) / 1000);
      if (seconds > 0) {
        trackTimeSpent("dashboard", seconds);
      }
    };
  }, []);

  const handleLogout = () => { 
    logout(); 
    navigate("/login"); 
  };

  if (!stats) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 bg-[#030014]">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px] animate-spin">
            <div className="h-full w-full bg-[#030014] rounded-[11px]" />
          </div>
          <p className="text-slate-400 text-xs font-medium tracking-wide animate-pulse">Loading your dashboard workspace...</p>
        </div>
      </MainLayout>
    );
  }

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Chart Styling & Data Setup
  const pieData = {
    labels: ["Completed", "Remaining"],
    datasets: [{ 
      data: [stats.completed || 0, stats.remaining || 100], 
      backgroundColor: ["#a855f7", "rgba(255, 255, 255, 0.05)"],
      borderColor: "rgba(255,255,255,0.05)",
      borderWidth: 1
    }],
  };

  const lineData = {
    labels: days,
    datasets: [{
      label: "Quizzes Taken",
      data: stats.weekly || [0, 0, 0, 0, 0, 0, 0],
      borderColor: "#a855f7",
      backgroundColor: "rgba(168, 85, 247, 0.04)",
      pointBackgroundColor: "#a855f7",
      pointBorderColor: "#fff",
      tension: 0.4,
      fill: true,
    }],
  };

  const timeData = {
    labels: days,
    datasets: [{
      label: "Study Time (mins)",
      data: stats.dailyTime || [0, 0, 0, 0, 0, 0, 0],
      backgroundColor: "rgba(6, 182, 212, 0.4)",
      borderColor: "#06b6d4",
      borderWidth: 1,
      borderRadius: 6,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { 
      legend: { labels: { color: "#94a3b8", font: { size: 11, weight: "500" } } } 
    },
    scales: {
      x: { ticks: { color: "#64748b", font: { size: 10 } }, grid: { display: false } },
      y: { ticks: { color: "#64748b", font: { size: 10 }, stepSize: 1 }, grid: { color: "rgba(255,255,255,0.02)" }, beginAtZero: true },
    },
  };

  const formatTime = (secs) => {
    if (!secs) return "0s";
    if (secs < 60) return `${secs}s`;
    if (secs < 3600) return `${Math.round(secs / 60)}m`;
    return `${Math.round(secs / 3600)}h`;
  };

  const totalAttemptedSubjects = stats.quizResults ? new Set(stats.quizResults.map(r => r.subject)).size : 0;
  const totalSubjectsCount = stats.subjects ? stats.subjects.length : 0;

  return (
    <MainLayout>
      <div className="relative min-h-screen text-[#f8fafc] font-sans bg-[#030014] pb-12 px-2 sm:px-4">
        
        {/* MATCHING BRANDING GRADIENTS */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.1),transparent_60%)] pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none" />

        {/* WELCOME BANNER BAR */}
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/[0.06] pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" /> Live Learning Dashboard
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              Welcome Back, <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">{user?.username || "Student"}</span>! 👋
            </h1>
            <p className="text-slate-400 text-sm mt-1">Great to see you today. Let's see how much progress you've made!</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="bg-white/[0.02] border border-white/[0.08] px-4 py-3 rounded-xl flex items-center gap-2 text-xs font-semibold text-slate-200 backdrop-blur-md">
              <FaRocket className="text-purple-400" size={13} /> 
              <span>Activity Score: <span className="text-purple-400 font-bold">{stats.totalQuizzes || 0} Quiz Points</span></span>
            </div>
            <button 
              onClick={handleLogout} 
              className="bg-white text-[#030014] hover:bg-slate-200 px-4 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-md cursor-pointer"
            >
              <FaSignOutAlt size={12} /> Logout
            </button>
          </div>
        </div>

        {/* MAIN HUD LAYOUT SPACE */}
        <div className="relative z-10 space-y-6">

          {/* QUICK STUDENT STAT CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* SCORE ACCURACY CARD */}
            <div className="relative overflow-hidden bg-white/[0.01] border border-white/[0.06] p-6 rounded-2xl backdrop-blur-xl group hover:border-purple-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <h2 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Average Accuracy</h2>
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400"><FaLightbulb size={13} /></div>
              </div>
              <h1 className={`text-4xl font-black mt-4 ${stats.avgAccuracy >= 70 ? "text-emerald-400" : stats.avgAccuracy >= 40 ? "text-amber-400" : "text-rose-400"}`}>
                {stats.avgAccuracy || 0}%
              </h1>
              <p className="text-slate-500 text-[11px] mt-2 flex items-center gap-1 font-medium">
                {stats.avgAccuracy >= 70 ? "🟢 Doing fantastic!" : stats.avgAccuracy >= 40 ? "🟡 Doing well, keep reviewing!" : stats.totalQuizzes === 0 ? "No quiz records yet" : "🔴 Needs a quick review"}
              </p>
            </div>

            {/* FOCUS HOURS TIME CARD */}
            <div className="relative overflow-hidden bg-white/[0.01] border border-white/[0.06] p-6 rounded-2xl backdrop-blur-xl group hover:border-cyan-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <h2 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Study Duration</h2>
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400"><FaClock size={13} /></div>
              </div>
              <h1 className="text-4xl font-black mt-4 text-cyan-400">{formatTime(stats.totalTime)}</h1>
              <p className="text-slate-500 text-[11px] mt-2 font-medium">Your total active study time</p>
            </div>

            {/* SMART NOTES ENROLLMENT CARD */}
            <div className="relative overflow-hidden bg-white/[0.01] border border-white/[0.06] p-6 rounded-2xl backdrop-blur-xl group hover:border-purple-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <h2 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Smart Notes</h2>
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400"><FaBookOpen size={13} /></div>
              </div>
              <h1 className="text-4xl font-black mt-4 text-purple-400">{stats.notesUploaded || 0}</h1>
              <p className="text-slate-500 text-[11px] mt-2 font-medium">Class study notes analyzed</p>
            </div>

            {/* AI INTERACTION MESSAGES CARD */}
            <div className="relative overflow-hidden bg-white/[0.01] border border-white/[0.06] p-6 rounded-2xl backdrop-blur-xl group hover:border-amber-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <h2 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">AI Questions Asked</h2>
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400"><FaCommentDots size={13} /></div>
              </div>
              <h1 className="text-4xl font-black mt-4 text-amber-400">{stats.aiMessages || 0}</h1>
              <p className="text-slate-500 text-[11px] mt-2 font-medium">Helpful AI assistant interactions</p>
            </div>
          </div>

          {/* DYNAMIC TRACK ALERT STRIPS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* WEAK CORRELATION BANNER */}
            <div className="relative border border-red-500/10 bg-red-500/[0.02] p-5 rounded-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 shrink-0">
                  <FaExclamationTriangle size={15} />
                </div>
                <div>
                  <h3 className="text-slate-400 text-xs font-semibold">Focus Topic Priority</h3>
                  <h2 className="text-base font-bold text-white mt-0.5">
                    {stats.weakSubject === "N/A" || !stats.weakSubject ? "Looking strong on all tracks!" : stats.weakSubject}
                  </h2>
                </div>
              </div>
              <span className="text-[10px] font-bold bg-red-500/10 text-red-400 px-2.5 py-1 rounded-lg border border-red-500/20 uppercase tracking-wide shrink-0">Review Next</span>
            </div>

            {/* PROGRESS REGISTRATION STRIP */}
            <div className="relative border border-cyan-500/10 bg-cyan-500/[0.02] p-5 rounded-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                  <FaGraduationCap size={16} />
                </div>
                <div>
                  <h3 className="text-slate-400 text-xs font-semibold">Subject Coverage</h3>
                  <h2 className="text-base font-bold text-white mt-0.5">
                    Attempted: {totalAttemptedSubjects} of {totalSubjectsCount} Subjects
                  </h2>
                </div>
              </div>
              <span className="text-[10px] font-bold bg-cyan-500/10 text-cyan-400 px-2.5 py-1 rounded-lg border border-cyan-500/20 uppercase tracking-wide shrink-0">{stats.completed || 0}% Progress</span>
            </div>
          </div>

          {/* INTERACTIVE CHARTS REGION */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* PROGRESS SPLIT CHART */}
            <div className="bg-white/[0.01] border border-white/[0.05] p-5 rounded-2xl shadow-lg backdrop-blur-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Course Progression</h3>
                <span className="text-[11px] text-purple-400 font-medium">Overall Spread</span>
              </div>
              <div className="h-[200px] w-full flex items-center justify-center">
                <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: "#94a3b8", font: { size: 11 } } } } }} />
              </div>
            </div>

            {/* TIME ACTIVITY TRACK */}
            <div className="bg-white/[0.01] border border-white/[0.05] p-5 rounded-2xl shadow-lg backdrop-blur-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Weekly Quiz Activity</h3>
                <span className="text-[11px] text-purple-400 font-medium">Trends</span>
              </div>
              <div className="h-[200px]">
                <Line data={lineData} options={chartOptions} />
              </div>
            </div>

            {/* RECOVERY SPEED CHART */}
            <div className="bg-white/[0.01] border border-white/[0.05] p-5 rounded-2xl shadow-lg backdrop-blur-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Daily Study Intensity</h3>
                <span className="text-[11px] text-cyan-400 font-medium">Focus Minutes</span>
              </div>
              <div className="h-[200px]">
                <Bar data={timeData} options={chartOptions} />
              </div>
            </div>
          </div>

          {/* PER SUBJECT BAR PROGRESS DATA */}
          {stats.subjectAccuracy && stats.subjectAccuracy.length > 0 && (
            <div className="bg-white/[0.01] border border-white/[0.05] p-6 rounded-2xl backdrop-blur-xl">
              <div className="flex justify-between items-center mb-6 border-b border-white/[0.04] pb-4">
                <h3 className="text-sm font-bold text-white tracking-tight">📚 Score Breakdown Per Subject</h3>
                <span className="text-xs text-slate-400 font-medium">Tracking {stats.subjectAccuracy.length} Classes</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {stats.subjectAccuracy.map((s, i) => (
                  <div key={i} className="space-y-1.5 p-2 rounded-xl transition-all">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">{s.subject}</span>
                      <span className={`font-bold ${s.accuracy >= 70 ? "text-emerald-400" : s.accuracy >= 40 ? "text-amber-400" : "text-rose-400"}`}>
                        {s.accuracy}% Accuracy <span className="text-slate-500 font-normal">({s.attempts} quiz{s.attempts > 1 ? "zes" : ""})</span>
                      </span>
                    </div>
                    <div className="w-full bg-white/[0.04] rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${s.accuracy >= 70 ? "bg-gradient-to-r from-emerald-500 to-teal-400" : s.accuracy >= 40 ? "bg-amber-400" : "bg-gradient-to-r from-rose-500 to-red-500"}`}
                        style={{ width: `${s.accuracy}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SMART AI STUDENT ASSISTANCE HUB */}
          <div className="relative overflow-hidden bg-gradient-to-r from-purple-950/20 via-indigo-950/10 to-cyan-950/20 border border-purple-500/20 p-6 sm:p-8 rounded-2xl">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
              <h2 className="text-base font-bold text-purple-300 tracking-tight">🤖 Your AI Learning Recommendations</h2>
            </div>
            
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300 list-none pl-0">
              {(stats.totalQuizzes === 0 || !stats.totalQuizzes) && (
                <li className="flex items-start gap-2 bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl leading-relaxed">
                  <span className="text-purple-400">✦</span> Take your first mock quiz inside a topic space to generate customized study recommendations.
                </li>
              )}
              {stats.weakSubject && stats.weakSubject !== "N/A" && (
                <li className="flex items-start gap-2 bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl leading-relaxed">
                  <span className="text-rose-400">✦</span> Your scores show that <span className="text-rose-400 font-bold">{stats.weakSubject}</span> needs some extra love. Try spending 15 minutes reviewing its study guide today!
                </li>
              )}
              {stats.avgAccuracy < 40 && stats.totalQuizzes > 0 && (
                <li className="flex items-start gap-2 bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl leading-relaxed">
                  <span className="text-amber-400">✦</span> Quizzes feel a bit tricky right now. Try reviewing your uploaded notes or flashcards *before* launching into your next quiz challenge.
                </li>
              )}
              {stats.avgAccuracy >= 40 && stats.avgAccuracy < 70 && (
                <li className="flex items-start gap-2 bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl leading-relaxed">
                  <span className="text-cyan-400">✦</span> You are making great progress! Review the questions you missed on your last attempt to push your scores past 70%.
                </li>
              )}
              {stats.avgAccuracy >= 70 && (
                <li className="flex items-start gap-2 bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl leading-relaxed">
                  <span className="text-emerald-400">✦</span> Outstanding performance! Your scores look solid. Try creating a customized "Hard Mode" quiz to challenge your knowledge bounds.
                </li>
              )}
              {stats.notesUploaded === 0 && (
                <li className="flex items-start gap-2 bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl leading-relaxed">
                  <span className="text-purple-400">✦</span> Upload your class PDFs or lecture notes transcripts so the AI can automatically create summarized practice tracks for you.
                </li>
              )}
            </ul>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;