import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { 
  FaGraduationCap, 
  FaPlus, 
  FaTrashAlt, 
  FaBook, 
  FaFolderOpen, 
  FaFire, 
  FaAward, 
  FaFilter, 
  FaCheckCircle 
} from "react-icons/fa";

// Global engineering dynamic mapping with Difficulty Weights and Credit Hours
const BRANCH_CURRICULUM = {
  "Computer Science & Engineering": {
    1: [
      { code: "MA-101", name: "Engineering Mathematics I", credits: 4, type: "Math", difficulty: "Hard" },
      { code: "PH-101", name: "Engineering Physics", credits: 4, type: "Core Science", difficulty: "Medium" },
      { code: "EE-101", name: "Basic Electrical Engineering", credits: 3, type: "Core Science", difficulty: "Hard" }
    ],
    2: [
      { code: "MA-201", name: "Engineering Mathematics II", credits: 4, type: "Math", difficulty: "Hard" },
      { code: "CH-201", name: "Engineering Chemistry", credits: 3, type: "Core Science", difficulty: "Easy" },
      { code: "CS-201", name: "Programming for Problem Solving", credits: 4, type: "Programming", difficulty: "Medium" }
    ],
    3: [
      { code: "CS-301", name: "Data Structures & Algorithms", credits: 4, type: "Programming", difficulty: "Hard" },
      { code: "CS-302", name: "Digital Electronics", credits: 3, type: "Hardware", difficulty: "Medium" },
      { code: "CS-303", name: "Discrete Mathematics", credits: 4, type: "Math", difficulty: "Hard" }
    ],
    4: [
      { code: "CS-401", name: "Machine Learning Foundations", credits: 4, type: "AI/ML", difficulty: "Hard" },
      { code: "CS-402", name: "Design & Analysis of Algorithms", credits: 4, type: "Theory", difficulty: "Hard" },
      { code: "CS-403", name: "Operating Systems", credits: 3, type: "Systems", difficulty: "Medium" },
      { code: "CS-404", name: "Computer Networks", credits: 3, type: "Systems", difficulty: "Medium" }
    ],
    5: [
      { code: "CS-501", name: "Database Management Systems", credits: 4, type: "Systems", difficulty: "Medium" },
      { code: "CS-502", name: "Theory of Computation", credits: 4, type: "Theory", difficulty: "Hard" },
      { code: "CS-503", name: "Software Engineering", credits: 3, type: "Management", difficulty: "Easy" }
    ],
    6: [
      { code: "CS-601", name: "Compiler Design", credits: 4, type: "Systems", difficulty: "Hard" },
      { code: "CS-602", name: "Artificial Intelligence", credits: 4, type: "AI/ML", difficulty: "Medium" },
      { code: "CS-603", name: "Cloud Computing Elective", credits: 3, type: "Elective", difficulty: "Easy" }
    ],
    7: [
      { code: "CS-701", name: "Cryptography & Network Security", credits: 4, type: "Security", difficulty: "Hard" },
      { code: "CS-702", name: "Big Data Analytics", credits: 3, type: "AI/ML", difficulty: "Medium" },
      { code: "CS-703", name: "Major Project Phase I", credits: 2, type: "Project", difficulty: "Medium" }
    ],
    8: [
      { code: "CS-801", name: "Distributed Systems", credits: 4, type: "Systems", difficulty: "Hard" },
      { code: "CS-802", name: "Professional Ethics & Seminars", credits: 2, type: "Management", difficulty: "Easy" },
      { code: "CS-803", name: "Major Project Phase II", credits: 6, type: "Project", difficulty: "Hard" }
    ]
  },
  "Data Science & AI": {
    4: [
      { code: "DS-401", name: "Statistics for Data Science", credits: 4, type: "Math", difficulty: "Hard" },
      { code: "DS-402", name: "Machine Learning Foundations", credits: 4, type: "AI/ML", difficulty: "Hard" },
      { code: "DS-403", name: "Data Warehousing & Mining", credits: 3, type: "Systems", difficulty: "Medium" },
      { code: "DS-404", name: "Linear Algebra", credits: 4, type: "Math", difficulty: "Medium" }
    ]
  },
  "Cyber Security": {
    4: [
      { code: "CY-401", name: "Network Security Protocols", credits: 4, type: "Security", difficulty: "Hard" },
      { code: "CY-402", name: "Applied Cryptography", credits: 4, type: "Security", difficulty: "Hard" },
      { code: "CY-403", name: "Ethical Hacking Lab", credits: 3, type: "Practical", difficulty: "Medium" }
    ]
  }
};

function Subjects() {
  const navigate = useNavigate();

  // Basic Profile Anchors
  const [selectedBranch, setSelectedBranch] = useState(localStorage.getItem("student_branch") || "Computer Science & Engineering");
  const [selectedSem, setSelectedSem] = useState(localStorage.getItem("student_sem") || "4");
  const [activeFilter, setActiveFilter] = useState("All");
  
  // Primary Track Storage
  const [mySubjects, setMySubjects] = useState(() => {
    return JSON.parse(localStorage.getItem("my_subjects_v2")) || [];
  });
  
  const [customName, setCustomName] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [customCredits, setCustomCredits] = useState("3");
  const [customDifficulty, setCustomDifficulty] = useState("Medium");

  useEffect(() => {
    localStorage.setItem("student_branch", selectedBranch);
    localStorage.setItem("student_sem", selectedSem);
  }, [selectedBranch, selectedSem]);

  useEffect(() => {
    localStorage.setItem("my_subjects_v2", JSON.stringify(mySubjects));
  }, [mySubjects]);

  const handleAutoGenerate = () => {
    const defaultList = BRANCH_CURRICULUM[selectedBranch]?.[selectedSem] || [];
    if (defaultList.length === 0) return;

    // Prevent duplicates by comparing object unique codes
    const updatedList = [...mySubjects];
    defaultList.forEach(presetItem => {
      if (!updatedList.some(item => item.code === presetItem.code)) {
        updatedList.push(presetItem);
      }
    });

    setMySubjects(updatedList);
  };

  const addSinglePreset = (subjectObj) => {
    if (mySubjects.some(item => item.code === subjectObj.code)) return;
    setMySubjects([...mySubjects, subjectObj]);
  };

  const removeSubject = (codeToRemove) => {
    setMySubjects(mySubjects.filter(s => s.code !== codeToRemove));
  };

  const addCustomElective = () => {
    if (!customName.trim()) return;
    const generatedCode = customCode.trim() ? customCode.toUpperCase().trim() : `ELEC-${Math.floor(100 + Math.random() * 900)}`;
    
    const newSubject = {
      code: generatedCode,
      name: customName.trim(),
      credits: parseInt(customCredits),
      type: "Elective/Custom",
      difficulty: customDifficulty,
      coverage: 0 // Default starting status for AI notes analyzer
    };

    setMySubjects([...mySubjects, newSubject]);
    setCustomName("");
    setCustomCode("");
  };

  // Calculations for Strategy Insights Hub
  const totalCreditsEarned = mySubjects.reduce((acc, curr) => acc + (curr.credits || 0), 0);
  const hardSubjectsCount = mySubjects.filter(s => s.difficulty === "Hard").length;

  const currentPresetChoices = BRANCH_CURRICULUM[selectedBranch]?.[selectedSem] || [];
  const uniqueTypes = ["All", ...new Set(mySubjects.map(s => s.type))];
  const filteredSubjects = activeFilter === "All" ? mySubjects : mySubjects.filter(s => s.type === activeFilter);

  return (
    <MainLayout>
      <div className="relative min-h-screen text-[#f8fafc] font-sans bg-[#030014] pb-12 px-2 sm:px-4">
        
        {/* LANDING PAGE GLOW MAPS */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.06),transparent_60%)] pointer-events-none" />

        {/* HERO HEADER */}
        <div className="relative z-10 border-b border-white/[0.06] pb-6 mb-8">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" /> Semester Mapping Matrix
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">Engineering Course Manager</h1>
          <p className="text-slate-400 text-sm mt-1">Select your profile branch and term layout below to generate interactive study models.</p>
        </div>

        {/* WORKLOAD INSIGHT PANEL (The unique feature missing in other apps) */}
        {mySubjects.length > 0 && (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 bg-gradient-to-r from-purple-950/20 via-slate-900/40 to-cyan-950/10 border border-purple-500/20 p-5 rounded-2xl backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400"><FaAward size={14} /></div>
              <div>
                <h4 className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider">Total Credit Load</h4>
                <p className="text-xl font-bold text-white">{totalCreditsEarned} Credit Hours</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400"><FaFire size={14} /></div>
              <div>
                <h4 className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider">High Intensity Subjects</h4>
                <p className="text-xl font-bold text-rose-400">{hardSubjectsCount} Heavy Modules</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400"><FaGraduationCap size={14} /></div>
              <div>
                <h4 className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider">AI Study Strategy Recommendation</h4>
                <p className="text-xs font-medium text-slate-300 mt-0.5">
                  {hardSubjectsCount >= 3 ? "⚠️ Heavy load. Review study notes early." : "✅ Balanced setup. Ready to start!"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* PROFILE SETUP DROP-DOWNS */}
        <div className="relative z-10 bg-white/[0.01] border border-white/[0.06] p-6 rounded-2xl backdrop-blur-xl mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Specialization Track</label>
              <select 
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full bg-[#030014] border border-white/[0.08] text-sm text-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition cursor-pointer"
              >
                {Object.keys(BRANCH_CURRICULUM).map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Current Semester</label>
              <select 
                value={selectedSem}
                onChange={(e) => setSelectedSem(e.target.value)}
                className="w-full bg-[#030014] border border-white/[0.08] text-sm text-slate-200 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => <option key={sem} value={sem}>Semester {sem}</option>)}
              </select>
            </div>

            <button
              onClick={handleAutoGenerate}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-md transition duration-200 cursor-pointer"
            >
              🚀 Generate Semester Track
            </button>
          </div>
        </div>

        {/* ACTIVE SUBJECT TRACKS WINDOW WITH SYSTEM INTERACTION */}
        {mySubjects.length > 0 && (
          <div className="relative z-10 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FaBook className="text-purple-400" size={14} /> My Dynamic Courses ({filteredSubjects.length})
              </h2>
              
              {/* Type Category Filter Badges */}
              <div className="flex flex-wrap items-center gap-2 bg-white/[0.02] p-1 rounded-xl border border-white/[0.04]">
                {uniqueTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setActiveFilter(type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                      activeFilter === type 
                        ? "bg-purple-600 text-white shadow-sm" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* SUBJECT GRID CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSubjects.map((subject) => (
                <div
                  key={subject.code}
                  className="group relative overflow-hidden bg-white/[0.01] border border-white/[0.06] p-5 rounded-2xl flex flex-col justify-between hover:border-purple-500/30 transition duration-300"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono bg-white/[0.04] text-slate-400 px-2 py-0.5 rounded border border-white/[0.06]">
                        {subject.code} · {subject.credits} Credits
                      </span>
                      <h3 
                        onClick={() => navigate(`/subjects/${encodeURIComponent(subject.name)}`)}
                        className="font-bold text-slate-100 text-sm mt-2 hover:text-purple-400 transition cursor-pointer line-clamp-1"
                      >
                        {subject.name}
                      </h3>
                    </div>
                    
                    <button
                      onClick={() => removeSubject(subject.code)}
                      className="text-slate-500 hover:text-rose-400 transition p-1 cursor-pointer"
                      title="Remove subject"
                    >
                      <FaTrashAlt size={11} />
                    </button>
                  </div>

                  {/* Adaptive Status Metrics Bar */}
                  <div className="mt-5 pt-4 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-medium text-slate-400">
                    <span className="flex items-center gap-1">
                      Difficulty: 
                      <span className={`font-semibold ${subject.difficulty === "Hard" ? "text-rose-400" : subject.difficulty === "Medium" ? "text-amber-400" : "text-emerald-400"}`}>
                        {subject.difficulty}
                      </span>
                    </span>
                    <span className="bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded font-mono text-[10px]">
                      {subject.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRESET SYLLABUS DIRECT ADD CARD BLOCK */}
        {currentPresetChoices.length > 0 && (
          <div className="relative z-10 border-t border-white/[0.04] pt-8 mb-8">
            <h3 className="text-xs font-bold text-purple-400 tracking-wider uppercase mb-4 font-mono flex items-center gap-2">
              <FaFilter size={11} /> Ready to Add Preset Curriculum Packages
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {currentPresetChoices.map((sub) => {
                const isAdded = mySubjects.some(item => item.code === sub.code);
                return (
                  <button
                    key={sub.code}
                    onClick={() => addSinglePreset(sub)}
                    disabled={isAdded}
                    className={`p-4 rounded-xl border text-left text-xs font-medium transition flex items-center justify-between ${
                      isAdded
                        ? "bg-white/[0.01] border-white/[0.04] text-slate-500 cursor-not-allowed"
                        : "bg-white/[0.02] border-white/[0.08] text-slate-200 hover:border-purple-500/50 hover:bg-purple-500/[0.04] cursor-pointer"
                    }`}
                  >
                    <div>
                      <p className="font-mono text-[10px] text-slate-500">{sub.code} · {sub.credits} Cr</p>
                      <p className="text-slate-300 font-bold mt-0.5">{sub.name}</p>
                    </div>
                    <span className="text-xs shrink-0 ml-4">
                      {isAdded ? <FaCheckCircle className="text-emerald-500" size={13} /> : <FaPlus size={10} className="text-purple-400" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* CUSTOM INJECTOR BLOCK FOR ELECTIVES AND OPEN RESEARCH TRACKS */}
        <div className="relative z-10 border-t border-white/[0.04] pt-8">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Add Custom Electives / Specialized Tracks</h2>
          <div className="bg-white/[0.01] border border-white/[0.04] p-5 rounded-2xl flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="Course Code (e.g., CS-401)"
                value={customCode}
                onChange={e => setCustomCode(e.target.value)}
                className="w-full bg-[#030014] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500 transition"
              />
              <input
                type="text"
                placeholder="Enter Subject Title Name..."
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                className="w-full sm:col-span-3 bg-[#030014] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-purple-500 transition"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-6 w-full sm:w-auto">
                <div className="flex-1 sm:flex-none">
                  <label className="block text-slate-500 text-[11px] uppercase tracking-wider mb-1 font-semibold">Credits</label>
                  <select 
                    value={customCredits} 
                    onChange={e => setCustomCredits(e.target.value)}
                    className="bg-[#030014] border border-white/[0.08] rounded-lg text-xs text-slate-300 px-3 py-2 outline-none w-full"
                  >
                    <option value="1">1 Credit</option>
                    <option value="2">2 Credits</option>
                    <option value="3">3 Credits</option>
                    <option value="4">4 Credits</option>
                    <option value="6">6 Credits</option>
                  </select>
                </div>
                
                <div className="flex-1 sm:flex-none">
                  <label className="block text-slate-500 text-[11px] uppercase tracking-wider mb-1 font-semibold">Difficulty Estimation</label>
                  <select 
                    value={customDifficulty} 
                    onChange={e => setCustomDifficulty(e.target.value)}
                    className="bg-[#030014] border border-white/[0.08] rounded-lg text-xs text-slate-300 px-3 py-2 outline-none w-full"
                  >
                    <option value="Easy">🟢 Easy Track</option>
                    <option value="Medium">🟡 Medium Review</option>
                    <option value="Hard">🔴 Hard Challenge</option>
                  </select>
                </div>
              </div>

              <button
                onClick={addCustomElective}
                className="w-full sm:w-auto bg-white text-[#030014] font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl hover:bg-slate-200 transition cursor-pointer"
              >
                Add Dynamic Subject
              </button>
            </div>
          </div>
        </div>

      </div>
    </MainLayout>
  );
}

export default Subjects;