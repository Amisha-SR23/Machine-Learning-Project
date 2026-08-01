import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getAllStats, trackPageVisit, trackTimeSpent } from "../context/StatsContext";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Tooltip, Legend,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

function Analytics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    trackPageVisit("analytics");
    const start = Date.now();
    setStats(getAllStats());
    return () => {
      const seconds = Math.round((Date.now() - start) / 1000);
      trackTimeSpent("analytics", seconds);
    };
  }, []);

  if (!stats) return <MainLayout><p className="text-gray-400">Loading...</p></MainLayout>;

  const formatTime = (secs) => {
    if (secs < 60) return `${secs}s`;
    if (secs < 3600) return `${Math.round(secs / 60)}m`;
    return `${(secs / 3600).toFixed(1)}h`;
  };

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const chartOptions = {
    plugins: { legend: { labels: { color: "#fff" } } },
    scales: {
      x: { ticks: { color: "#9ca3af" }, grid: { color: "#ffffff10" } },
      y: { ticks: { color: "#9ca3af" }, grid: { color: "#ffffff10" }, beginAtZero: true },
    },
  };

  const accuracyTrendData = {
    labels: stats.quizResults.slice(-10).map((_, i) => `Quiz ${i + 1}`),
    datasets: [{
      label: "Accuracy %",
      data: stats.quizResults.slice(-10).map(r => r.accuracy),
      borderColor: "#a855f7",
      backgroundColor: "rgba(168,85,247,0.1)",
      tension: 0.4,
      fill: true,
    }],
  };

  const subjectBarData = {
    labels: stats.subjectAccuracy.map(s => s.subject.length > 12 ? s.subject.slice(0, 12) + "..." : s.subject),
    datasets: [{
      label: "Accuracy %",
      data: stats.subjectAccuracy.map(s => s.accuracy),
      backgroundColor: stats.subjectAccuracy.map(s =>
        s.accuracy >= 70 ? "rgba(34,197,94,0.7)" : s.accuracy >= 40 ? "rgba(234,179,8,0.7)" : "rgba(239,68,68,0.7)"
      ),
      borderRadius: 8,
    }],
  };

  const timeBarData = {
    labels: days,
    datasets: [{
      label: "Time (mins)",
      data: stats.dailyTime,
      backgroundColor: "rgba(168,85,247,0.6)",
      borderRadius: 8,
    }],
  };

  const pieData = {
    labels: ["Completed", "Remaining"],
    datasets: [{ data: [stats.completed, stats.remaining], backgroundColor: ["#a855f7", "#1e293b"] }],
  };

  const bestSubject = stats.subjectAccuracy.length > 0
    ? [...stats.subjectAccuracy].sort((a, b) => b.accuracy - a.accuracy)[0]
    : null;

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold">📊 Analytics</h1>
      <p className="text-gray-400 mt-2">Your real learning progress — all from actual activity</p>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h3 className="text-gray-400 text-sm">Subjects Added</h3>
          <p className="text-4xl font-bold mt-2 text-purple-400">{stats.subjects.length}</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h3 className="text-gray-400 text-sm">Notes Uploaded</h3>
          <p className="text-4xl font-bold mt-2 text-blue-400">{stats.notesUploaded}</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h3 className="text-gray-400 text-sm">Quizzes Taken</h3>
          <p className="text-4xl font-bold mt-2 text-green-400">{stats.totalQuizzes}</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h3 className="text-gray-400 text-sm">Avg Accuracy</h3>
          <p className={`text-4xl font-bold mt-2 ${stats.avgAccuracy >= 70 ? "text-green-400" : stats.avgAccuracy >= 40 ? "text-yellow-400" : "text-red-400"}`}>
            {stats.avgAccuracy}%
          </p>
        </div>
      </div>

      {/* Study Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <div className="bg-white/5 border border-white/10 p-5 rounded-3xl">
          <p className="text-gray-400 text-sm">Total Study Time</p>
          <p className="text-2xl font-bold mt-1 text-orange-400">{formatTime(stats.totalTime)}</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-5 rounded-3xl">
          <p className="text-gray-400 text-sm">AI Messages</p>
          <p className="text-2xl font-bold mt-1 text-pink-400">{stats.aiMessages}</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-5 rounded-3xl">
          <p className="text-gray-400 text-sm">Best Subject</p>
          <p className="text-lg font-bold mt-1 text-green-400 truncate">
            {bestSubject ? `${bestSubject.subject} (${bestSubject.accuracy}%)` : "N/A"}
          </p>
        </div>
        <div className="bg-white/5 border border-white/10 p-5 rounded-3xl">
          <p className="text-gray-400 text-sm">Weak Subject</p>
          <p className="text-lg font-bold mt-1 text-red-400 truncate">
            {stats.weakSubject === "N/A" ? "Take quizzes!" : stats.weakSubject}
          </p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-4">📈 Accuracy Trend (Last 10 Quizzes)</h2>
          {stats.quizResults.length > 0 ? (
            <Line data={accuracyTrendData} options={chartOptions} />
          ) : (
            <p className="text-gray-500 text-center py-10">Take quizzes to see your trend</p>
          )}
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-4">⏱️ Daily Study Time</h2>
          <Bar data={timeBarData} options={chartOptions} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-4">📚 Per Subject Accuracy</h2>
          {stats.subjectAccuracy.length > 0 ? (
            <Bar data={subjectBarData} options={chartOptions} />
          ) : (
            <p className="text-gray-500 text-center py-10">Take subject quizzes to see data</p>
          )}
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-4">🎯 Course Completion</h2>
          <div className="w-48 mx-auto">
            <Pie data={pieData} />
          </div>
          <p className="text-center text-gray-400 mt-4">{stats.completed}% subjects attempted</p>
        </div>
      </div>

      {/* Per Subject Table */}
      {stats.subjectAccuracy.length > 0 && (
        <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-6">🏆 Subject Leaderboard</h2>
          <div className="space-y-4">
            {[...stats.subjectAccuracy].sort((a, b) => b.accuracy - a.accuracy).map((s, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-300 flex items-center gap-2">
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} {s.subject}
                  </span>
                  <span className={`font-bold ${s.accuracy >= 70 ? "text-green-400" : s.accuracy >= 40 ? "text-yellow-400" : "text-red-400"}`}>
                    {s.accuracy}% · {s.attempts} attempt{s.attempts > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${s.accuracy >= 70 ? "bg-green-500" : s.accuracy >= 40 ? "bg-yellow-500" : "bg-red-500"}`}
                    style={{ width: `${s.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Quiz History */}
      {stats.quizResults.length > 0 && (
        <div className="mt-6 bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-6">🕐 Recent Quiz History</h2>
          <div className="space-y-3">
            {[...stats.quizResults].reverse().slice(0, 8).map((r, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                <div>
                  <p className="font-semibold">{r.subject}</p>
                  <p className="text-gray-400 text-xs">{new Date(r.date).toLocaleDateString()} · {r.timeSpent}s</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${r.accuracy >= 70 ? "text-green-400" : r.accuracy >= 40 ? "text-yellow-400" : "text-red-400"}`}>
                    {r.score}/{r.total} · {r.accuracy}%
                  </p>
                  <p className="text-gray-500 text-xs">
                    {r.accuracy >= 70 ? "🟢 Strong" : r.accuracy >= 40 ? "🟡 Brush Up" : "🔴 Needs Study"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.quizResults.length === 0 && (
        <div className="mt-8 text-center py-16 bg-white/5 border border-white/10 rounded-3xl">
          <p className="text-5xl mb-4">📊</p>
          <p className="text-xl font-bold text-gray-300">No data yet!</p>
          <p className="text-gray-500 mt-2">Take quizzes and upload notes to see your analytics here</p>
        </div>
      )}

    </MainLayout>
  );
}

export default Analytics;