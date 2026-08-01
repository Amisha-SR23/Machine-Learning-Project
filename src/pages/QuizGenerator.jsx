import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import axios from "axios";
import { 
  FaGraduationCap, FaVolumeUp, FaVideo, FaLayerGroup, 
  FaBrain, FaBookOpen, FaUndo, FaArrowRight, FaVolumeMute 
} from "react-icons/fa";

function QuizGenerator() {
  const [selectedSubject, setSelectedSubject] = useState("CUSTOM: Engineering Chemistry");
  const [difficulty, setDifficulty] = useState("Medium");
  const [activeSuiteTab, setActiveSuiteTab] = useState("topper");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Quiz States
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizDone, setQuizDone] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");

  // Flash memory card toggle state
  const [flippedCard, setFlippedCard] = useState(null);

  // 📝 Standard Multiple-Choice Questions
  const mockQuestions = [
    {
      question: "What is the primary function of a zeolite process in water treatment technology?",
      options: [
        "Removal of temporary and permanent hardness causing divalent ions via sodium base exchange.",
        "Complete neutralization of dissolved oxygen contaminants.",
        "Coagulation of colloidal organic sludge suspensions.",
        "Disinfection of pathogenic bacteria colonies."
      ],
      answer: "Removal of temporary and permanent hardness causing divalent ions via sodium base exchange."
    },
    {
      question: "Which of the following compounds is responsible for causing permanent hardness in a boiler water feed?",
      options: [
        "Calcium Bicarbonate Ca(HCO3)2",
        "Magnesium Sulfate MgSO4",
        "Sodium Chloride NaCl",
        "Potassium Carbonate K2CO3"
      ],
      answer: "Magnesium Sulfate MgSO4"
    }
  ];

  // 🏆 CONSOLIDATED MASTER STUDY PACK (Generated once at the end for the whole module)
  const masterStudyPack = {
    topperNote: `✏️ TOPPER'S ENGINEERING CHEMISTRY NOTEBOOK (MODULE 1: WATER TECHNOLOGY)

[🌟 CRITICAL 14-MARK EXAM BLUEPRINT]
When writing about the Zeolite / Permutit Process, structure your theory sheets using this exact layout sequence to secure absolute maximum marks from the evaluator:

1. DEFINITION MATRIX:
• Clearly state that Zeolites are hydrated sodium aluminosilicates with the structural empirical ratio formula: Na2O · Al2O3 · xSiO2 · yH2O (where x = 2-10, y = 2-6). 
• Highlight that they possess an active crystalline framework capable of exchanging sodium ions reversibly for hardness-causing Ca²⁺ and Mg²⁺ cations.

2. CORE REACTION MECHANISMS (Double-Underline both in your answer sheets!):
• Softening Cycle:
  Na2Ze + Ca(HCO3)2  ───>  CaZe + 2NaHCO3 (Soluble, non-hardness forming)
  Na2Ze + MgSO4      ───>  MgZe + Na2SO4

• Regeneration Cycle (Triggered when the bed gets completely exhausted):
  CaZe + 2NaCl (10% Brine Solution) ───> Na2Ze (Regenerated bed) + CaCl2 (Washed out to drain)

3. EXAMINER CRITIQUE TIPS:
• Always list two major limitations: (a) Feed water must be completely free of suspended sludge particles to prevent clogging the active micro-pores, and (b) Highly acidic water destroys the core zeolite framework structure.
• Underline "Residual hardness achieved is near 0-2 ppm limits" using a yellow or red highlighter sketch for instant visual impact.`,
    
    flashcards: [
      { front: "Empirical Chemical Composition of Zeolite", back: "Na2O . Al2O3 . xSiO2 . yH2O" },
      { front: "Regenerant Reactant Concentration", back: "10% Brine Solution (Aqueous NaCl)" },
      { front: "Boiler Troubles: CaSO4 causes what?", back: "Hard, highly adherent insulating Scale formation" },
      { front: "Prime Carbonate Conditioning Agent", back: "Sodium Carbonate (Na2CO3)" }
    ],
    
    videos: [
      { title: "Zeolite Softening Process & Regeneration Chemistry", channel: "NPTEL Phase I / Engineering Chemistry Hub" },
      { title: "Boiler Troubles: Scale, Sludge, and Caustic Embrittlement", channel: "Gate Academy Lectures" }
    ]
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setQuizDone(false);
    setCurrentQ(0);
    setAnswers([]);
    setSelectedOption("");
  };

  const handleNext = () => {
    const q = mockQuestions[currentQ];
    setAnswers([...answers, { question: q.question, selected: selectedOption, isCorrect: selectedOption === q.answer }]);
    setSelectedOption("");

    if (currentQ + 1 >= mockQuestions.length) {
      setQuizDone(false);
      setQuizStarted(false);
      setQuizDone(true);
    } else {
      setCurrentQ(currentQ + 1);
    }
  };

  // 🔊 Audio Narrator (TTS Speech Driver)
  const handleToggleSpeech = (text) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const cleanText = text.replace(/[$#•*✏️[\]()─>²⁺]/g, " "); 
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
          <FaBrain className="text-purple-400" /> AI Quiz Suite
        </h1>
        <p className="text-gray-400 mt-2">Test your capabilities and unlock a master topper revision blueprint pack.</p>

        {!quizStarted && !quizDone ? (
          /* SECTION 1: QUIZ OPTIONS SELECTOR SETUP */
          <div className="mt-8 space-y-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">📘 Select Subject</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["MA-101: Engineering Mathematics I", "PH-101: Engineering Physics", "EE-101: Basic Electrical Engineering", "CUSTOM: Engineering Chemistry"].map(sub => (
                  <button 
                    key={sub} type="button" onClick={() => setSelectedSubject(sub)}
                    className={`p-4 rounded-xl text-xs font-semibold border text-left transition ${selectedSubject === sub ? "border-purple-500 bg-purple-600/20 text-white" : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"}`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">⚡ Difficulty</h3>
              <div className="grid grid-cols-3 gap-3">
                {["Easy", "Medium", "Hard"].map(diff => (
                  <button 
                    key={diff} type="button" onClick={() => setDifficulty(diff)}
                    className={`p-3 rounded-xl text-xs font-bold border transition ${difficulty === diff ? "border-purple-500 bg-purple-600/20 text-white" : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"}`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleStartQuiz}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl font-bold text-sm transition shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              Start Module Assessment Questions <FaArrowRight size={12} />
            </button>
          </div>
        ) : quizStarted && !quizDone ? (
          /* SECTION 2: CLEAN INTERACTIVE QUIZ MODE (NO EXTRA TEXT CLUTTER HERE) */
          <div className="mt-8 bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="mb-4 text-xs font-mono text-purple-400 uppercase tracking-wider">Question {currentQ + 1} of {mockQuestions.length}</div>
            <h2 className="text-xl font-medium text-white mb-6">{mockQuestions[currentQ].question}</h2>
            
            <div className="space-y-3">
              {mockQuestions[currentQ].options.map((opt, i) => (
                <button
                  key={i} onClick={() => setSelectedOption(opt)}
                  className={`w-full p-4 rounded-xl text-sm text-left border transition cursor-pointer ${selectedOption === opt ? "border-purple-500 bg-purple-600/20 text-white" : "border-white/10 bg-white/5 text-gray-300 hover:border-purple-500/40"}`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={handleNext} disabled={!selectedOption}
                className="bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition cursor-pointer"
              >
                {currentQ + 1 === mockQuestions.length ? "Finish Assessment 🎉" : "Submit Answer →"}
              </button>
            </div>
          </div>
        ) : (
          /* SECTION 3: THE COMPACT UNLOCKED MASTER AI KNOWLEDGE SUITE */
          <div className="mt-8 space-y-6">
            <div className="bg-purple-600/10 border border-purple-500/20 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-purple-400">Assessment Pack Complete</span>
                <h2 className="text-2xl font-bold text-white mt-1">Study Suite Unlocked: {selectedSubject}</h2>
              </div>
              <button 
                onClick={handleStartQuiz} 
                className="bg-white/5 text-white border border-white/10 hover:bg-white/10 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer"
              >
                <FaUndo size={11} /> Retake Quiz
              </button>
            </div>

            {/* Navigation Tabs for Master Module Materials */}
            <div className="flex bg-black/40 p-1.5 rounded-xl border border-white/[0.08] overflow-x-auto gap-1">
              {[
                { id: "topper", label: "🏆 Master Topper Notes Pack", icon: <FaGraduationCap /> },
                { id: "cards", label: "🎴 Active Recall Cards", icon: <FaLayerGroup /> },
                { id: "video", label: "📺 Smart Video References", icon: <FaVideo /> }
              ].map(tab => (
                <button
                  key={tab.id} onClick={() => setActiveSuiteTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition whitespace-nowrap cursor-pointer ${activeSuiteTab === tab.id ? "bg-purple-600 text-white" : "text-gray-400 hover:text-white"}`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            {/* TAB RENDERING CANVAS */}
            <div className="mt-4">
              {/* Tab 1: Simulated Topper Handwritten Notebook */}
              {activeSuiteTab === "topper" && (
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <button
                      onClick={() => handleToggleSpeech(masterStudyPack.topperNote)}
                      className={`text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition border cursor-pointer ${isSpeaking ? "bg-rose-600/20 border-rose-500/30 text-rose-400" : "bg-purple-600/20 border-purple-500/30 text-purple-400 hover:bg-purple-600 hover:text-white"}`}
                    >
                      {isSpeaking ? <><FaVolumeMute /> Stop AI Narrator</> : <><FaVolumeUp /> 🔊 Listen to Summary Explanation</>}
                    </button>
                  </div>

                  {/* High Quality White Paper Notebook Simulator Frame */}
                  <div className="w-full bg-[#fcfcfa] border-l-[6px] border-rose-400 rounded-md shadow-2xl p-8 sm:p-12 text-[#232f3e] font-serif relative">
                    <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-slate-400 select-none">Sheet No. 01</div>
                    <div className="text-sm leading-8 whitespace-pre-line font-medium tracking-wide antialiased">
                      {masterStudyPack.topperNote}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Combined Active Recall Flash Memory Cards */}
              {activeSuiteTab === "cards" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {masterStudyPack.flashcards.map((card, idx) => (
                    <div 
                      key={idx} onClick={() => setFlippedCard(flippedCard === idx ? null : idx)}
                      className="h-44 cursor-pointer [perspective:1000px]"
                    >
                      <div className={`relative w-full h-full text-center transition-transform duration-500 [transform-style:preserve-3d] ${flippedCard === idx ? "[transform:rotateY(180deg)]" : ""}`}>
                        {/* Card Front */}
                        <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-center items-center p-4 [backface-visibility:hidden]">
                          <span className="text-[9px] uppercase tracking-wider font-mono text-purple-400 mb-2">Memory Spark</span>
                          <p className="text-white font-medium text-sm leading-6">{card.front}</p>
                        </div>
                        {/* Card Back */}
                        <div className="absolute inset-0 bg-purple-600 text-white rounded-2xl flex flex-col justify-center items-center p-4 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                          <span className="text-[9px] uppercase tracking-wider font-mono text-purple-200 mb-2">Recall Verified</span>
                          <p className="font-bold text-xs tracking-wide leading-5">{card.back}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Curated Subject Video Search Links */}
              {activeSuiteTab === "video" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {masterStudyPack.videos.map((vid, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 flex items-center gap-1">
                          🟢 AI Concept Overlap Match
                        </span>
                        <h4 className="text-white font-bold text-base mt-2">{vid.title}</h4>
                        <p className="text-xs text-gray-400 mt-1">Recommended Stream: <span className="text-purple-400 font-medium">{vid.channel}</span></p>
                      </div>
                      
                      <a 
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(vid.title + " " + vid.channel)}`}
                        target="_blank" rel="noreferrer"
                        className="mt-4 inline-flex items-center justify-center gap-1.5 bg-rose-600/10 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/20 text-xs font-bold py-2 px-4 rounded-xl transition"
                      >
                        <FaVideo size={11} /> Launch YouTube Reference Search
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default QuizGenerator;