import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  FaArrowRight, 
  FaBrain, 
  FaGraduationCap, 
  FaBookOpen, 
  FaRocket 
} from "react-icons/fa6";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#030014] text-[#f8fafc] font-sans antialiased overflow-hidden flex flex-col justify-between">
      
      {/* COSMIC AMBIENT GLOWS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.2),transparent_60%)] pointer-events-none" />
      <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-purple-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute -right-20 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      {/* MODERN NAVIGATION */}
      <nav className="relative z-30 max-w-7xl w-full mx-auto px-6 py-5 flex items-center justify-between border-b border-white/[0.05] bg-[#030014]/70 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-[1px] shadow-[0_0_20px_rgba(147,51,234,0.3)]">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#030014]">
              <FaRocket className="text-purple-400 text-sm" />
            </div>
          </div>
          <div>
            <span className="text-base font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              EduGenie <span className="text-cyan-400 font-light">AI</span>
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Link 
            to="/login" 
            className="text-xs font-semibold text-slate-400 hover:text-white transition-colors duration-200"
          >
            Sign In
          </Link>
          <Link 
            to="/login" 
            className="text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 rounded-xl hover:opacity-90 transition-all duration-200 shadow-[0_4px_15px_rgba(147,51,234,0.3)]"
          >
            Start Free
          </Link>
        </div>
      </nav>

      {/* STUDENT HERO SECTION */}
      <main className="relative z-20 max-w-5xl w-full mx-auto px-6 pt-16 pb-12 text-center my-auto flex flex-col items-center">
        
        {/* INTERACTIVE BADGE */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide text-purple-300 mb-6 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" /> The Ultimate Engineering Companion
        </motion.div>

        {/* BOLD STUDENT TYPOGRAPHY */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl leading-[1.15]"
        >
          Supercharge Your Studies.
          <br />
          Master Exams in{" "}
          <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Half the Time.
          </span>
        </motion.h1>

        {/* STUDENT-CENTRIC COPY */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-sm sm:text-base text-slate-400 font-normal max-w-2xl leading-relaxed font-sans"
        >
          Say goodbye to endless cramming. Turn complex lectures, PDFs, and coding problems into beautifully organized notes and personalized practice quizzes instantly.
        </motion.p>

        {/* MAIN BUTTON */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10"
        >
          <Link 
            to="/login" 
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 px-7 py-4 font-bold text-xs text-white shadow-[0_0_30px_rgba(147,51,234,0.3)] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-all duration-300"
          >
            Open Your Study Dashboard <FaArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* BENTO FEATURE GRID */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left"
        >
          {/* Card 1 */}
          <div className="border border-white/[0.05] bg-white/[0.02] p-6 rounded-2xl backdrop-blur-md hover:border-purple-500/30 transition-all duration-300 group">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4 group-hover:bg-purple-500/20 transition-all">
              <FaBookOpen size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">AI Lecture Summaries</h3>
            <p className="mt-2 text-xs text-slate-400 font-sans leading-relaxed">Drop your professor's long presentation slides or script and get clean, bulleted high-yield study sets.</p>
          </div>

          {/* Card 2 */}
          <div className="border border-white/[0.05] bg-white/[0.02] p-6 rounded-2xl backdrop-blur-md hover:border-indigo-500/30 transition-all duration-300 group">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500/20 transition-all">
              <FaBrain size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">Smart Code & Exam Prep</h3>
            <p className="mt-2 text-xs text-slate-400 font-sans leading-relaxed">Generate targeted mock questions formatted specifically around tricky engineering concepts.</p>
          </div>

          {/* Card 3 */}
          <div className="border border-white/[0.05] bg-white/[0.02] p-6 rounded-2xl backdrop-blur-md hover:border-cyan-500/30 transition-all duration-300 group">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:bg-cyan-500/20 transition-all">
              <FaGraduationCap size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">Grade Tracking</h3>
            <p className="mt-2 text-xs text-slate-400 font-sans leading-relaxed">Pinpoint exact knowledge gaps before real test days so you know exactly what to study next.</p>
          </div>
        </motion.div>

      </main>

      {/* FOOTER */}
      <footer className="relative z-20 max-w-7xl w-full mx-auto px-6 py-5 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2 bg-[#030014]/80">
        <div>Designed for the next generation of engineers.</div>
        <div>&copy; 2026 EduGenie AI. All rights reserved.</div>
      </footer>

    </div>
  );
}