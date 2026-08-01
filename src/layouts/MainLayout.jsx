import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  Brain,
  BarChart3,
  Settings,
  MessageSquare,
  BookOpen,
} from "lucide-react";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-white text-black dark:bg-slate-950 dark:text-white">

      {/* Sidebar */}
      <div className="w-72 bg-white/5 backdrop-blur-lg border-r border-white/10 p-6">

        <h1 className="text-3xl font-bold text-purple-400 mb-10">
          EduGenie AI
        </h1>

        <div className="space-y-4">

          <Link to="/dashboard" className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-600/20 transition">
            <LayoutDashboard size={22} />
            Dashboard
          </Link>

          <Link to="/subjects" className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-600/20 transition">
            <BookOpen size={22} />
            My Subjects
          </Link>

          <Link to="/upload" className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-600/20 transition">
            <Upload size={22} />
            Upload Notes
          </Link>

          <Link to="/quiz" className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-600/20 transition">
            <Brain size={22} />
            Quiz Generator
          </Link>

          <Link to="/assistant" className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-600/20 transition">
            <MessageSquare size={22} />
            AI Assistant
          </Link>

          <Link to="/analytics" className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-600/20 transition">
            <BarChart3 size={22} />
            Analytics
          </Link>

          <Link to="/settings" className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-600/20 transition">
            <Settings size={22} />
            Settings
          </Link>

        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {children}
      </div>

    </div>
  );
}

export default MainLayout;