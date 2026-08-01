import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import axios from "axios";
import { 
  FaTimes, FaEye, FaCloudUploadAlt, 
  FaSpinner, FaBookOpen, FaVolumeUp, FaPause, FaStop 
} from "react-icons/fa";

function SubjectDetail() {
  const { subjectName } = useParams();
  const subject = decodeURIComponent(subjectName || "Design & Analysis of Algorithms");

  const [activeTab, setActiveTab] = useState("syllabus");
  const [syllabusFile, setSyllabusFile] = useState(null);
  const [isUploadingSyllabus, setIsUploadingSyllabus] = useState(false);
  
  const [syllabusData, setSyllabusData] = useState({ modules: [] });
  const [loadingNotes, setLoadingNotes] = useState(null);
  const [loadingExam, setLoadingExam] = useState(false);
  const [examType, setExamType] = useState("Semester"); 
  const [examPaper, setExamPaper] = useState("");

  // Auto-align syllabus based on parameter paths
  useEffect(() => {
    const lowerSub = subject.toLowerCase();
    if (lowerSub.includes("algorithm") || lowerSub.includes("daa") || lowerSub.includes("design")) {
      setSyllabusData({
        modules: [
          { num: 1, name: "Introduction to Algorithms: Asymptotic Notations, Recurrence Relations, and Mathematical Frameworks" },
          { num: 2, name: "Divide-and-Conquer Technique & Greedy Methodologies (Knapsack, Job Scheduling, MST algorithms)" },
          { num: 3, name: "Dynamic Programming Architectures (0/1 Knapsack, TSP, All-Pairs Shortest Paths) & Decrease-and-Conquer" },
          { num: 4, name: "Backtracking & Branch-and-Bound State-Space Tree Implementations (N-Queens, Subset Sum)" },
          { num: 5, name: "NP-Completeness Theory: P, NP, NP-Complete, NP-Hard Classes, and Approximation Paradigms" }
        ]
      });
    } else if (lowerSub.includes("chemistry")) {
      setSyllabusData({
        modules: [
          { num: 1, name: "Water Technology, Hardness Conversions & Material Chemistry Structures" },
          { num: 2, name: "Energy Storage Fields, Chemical/Lithium-Ion Batteries & Fuel Cells" },
          { num: 3, name: "Corrosion Science Metrics & Modern Protective Electroplating Technology" },
          { num: 4, name: "High-Performance Structural Polymers & Advanced Synthesis Composite Matrixes" },
          { num: 5, name: "Instrumental Quantitative Chemical Analysis & Potentiometric Biosensors" }
        ]
      });
    } else {
      setSyllabusData({
        modules: [
          { num: 1, name: "Foundational Theories & Structural Framework Design Principles" },
          { num: 2, name: "Core Architecture Execution, Methods, and Optimization Matrixes" },
          { num: 3, name: "Advanced Integration Blueprints & Secondary Module Dynamics" },
          { num: 4, name: "System Verification, Debugging Paradigms & Boundary Condition Testing" },
          { num: 5, name: "Deployment Frameworks, Future Technology Trends & Scale Optimization" }
        ]
      });
    }
    setExamPaper("");
  }, [subject]);

  const fetchFullModuleNotes = async (moduleNum, moduleName) => {
    setLoadingNotes(moduleNum);
    const isDAA = subject.toLowerCase().includes("algorithm") || subject.toLowerCase().includes("daa") || subject.toLowerCase().includes("design");
    
    try {
      const res = await axios.post("http://127.0.0.1:5000/generate-full-module-notes", {
        subject, moduleNumber: moduleNum, moduleName: moduleName
      });
      openNotesInNewTab(`MODULE ${moduleNum}: ${moduleName}`, res.data.notes);
    } catch (err) {
      let notesLayout = "";
      if (isDAA) {
        if (moduleNum === 1) {
          notesLayout = `UNIVERSITY EXAM STUDIO NOTE PACK — CORE COMPREHENSIVE TEXTBOOK VOLUMES
COURSE: DESIGN & ANALYSIS OF ALGORITHMS (DAA) | MODULE 1: INTRODUCTION & ANALYSIS BLUEPRINTS

================================================================================
1.1 CORE CONCEPTS & DEFINITIONAL PRINCIPLES FROM START TO MODULE END
================================================================================
An algorithm is any well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output. It is a sequence of computational steps that transform the input into the output.

To calculate efficiency objectively without depending on local micro-processors or hardware architectures, execution behaviors are quantified via growth patterns under massive input scaling arrays (n).

• Time Complexity Analysis: Tracks the rate of growth in execution steps as problem sizes increase.
• Space Complexity Analysis: Quantifies transient dynamic memory block requests required during processing lifecycle routines.

================================================================================
1.2 MATHEMATICAL DERIVATIONS & REGULATORY DEFINITIONS
================================================================================
[⚠️ MOST IMPORTANT FOR UNIVERSITY EXAMS - MANDATORY DEFINITIONS]

1. Big-O Notation (O) - Asymptotic Upper Bound:
   f(n) = O(g(n)) if and only if there exist positive constants c and n0 such that:
   0 <= f(n) <= c * g(n) for all n >= n0.
   Purpose: Establishes a definitive absolute maximum execution boundary for worst-case runtime profiles.

2. Big-Omega Notation (Ω) - Asymptotic Lower Bound:
   f(n) = Ω(g(n)) if and only if there exist positive constants c and n0 such that:
   0 <= c * g(n) <= f(n) for all n >= n0.
   Purpose: Guarantees a minimum operational velocity baseline under best-case input streams.

3. Big-Theta Notation (Θ) - Asymptotic Tight Bound:
   f(n) = Θ(g(n)) if and only if there exist positive constants c1, c2, and n0 such that:
   c1 * g(n) <= f(n) <= c2 * g(n) for all n >= n0.
   Purpose: Confirms that an algorithm matches a specific computational curve precisely.

[⚠️ MUST-KNOW EXAM DERIVATION: RECURRENCE RELATIONS]
When algorithms process recursively using Divide-and-Conquer partitions, processing profiles correspond directly to mathematical recurrences.
Example: T(n) = 2T(n/2) + n

Let's solve via Master's Theorem parameters:
The general model maps to: T(n) = aT(n/b) + f(n)
Here, a = 2, b = 2, and f(n) = n.
Calculate the critical baseline ratio: n^(log_b a) = n^(log_2 2) = n^1.
Compare f(n) with n^(log_b a): Both are equal to n^1.
This matches Master's Theorem Case 2 criteria exactly. Thus, the derived mathematical complexity bound evaluates explicitly to:
T(n) = Θ(n log n).

================================================================================
1.3 FULLY SOLVED UNIVERSITY EXERCISE PROBLEMS
================================================================================
Problem 1: Formally evaluate the absolute worst-case time complexity for the following block of nested loops:
  int counter = 0;
  for (int i = 0; i < n; i++) {
      for (int j = i; j < n; j++) {
          counter++;
      }
  }

Step-by-Step Analytical Marks Accumulation Breakdown:
1. The outer loop initializes index tracking at zero and increments uniformly until matching bound limit 'n'. It runs 'n' iterations.
2. The nested inner loop relies dynamically on the state value of index 'i':
   - When i = 0, inner processes exactly 'n' times.
   - When i = 1, inner processes exactly 'n - 1' times.
   - When i = n - 1, inner processes exactly 1 time.
3. Total compilation cycles map to the standard arithmetic series sum equation:
   Sum = n + (n - 1) + (n - 2) + ... + 2 + 1
   Sum = [n * (n + 1)] / 2
   Sum = (n^2 / 2) + (n / 2)
4. Eliminating lower order variable elements and fractional constants confirms a true algorithmic execution complexity bound of O(n^2).`;
        } else {
          notesLayout = `UNIVERSITY EXAM STUDIO NOTE PACK — CORE COMPREHENSIVE TEXTBOOK VOLUMES
COURSE: DESIGN & ANALYSIS OF ALGORITHMS (DAA) | MODULE ${moduleNum}: ${moduleName}

================================================================================
2.1 CONCEPTUAL BREAKDOWN & ALGORITHM PATHWAYS (FULL VOLUMES)
================================================================================
This segment details the algorithmic design methodologies standard to university evaluations. Ensure full recall of all tracking diagrams and state vectors during examination sessions from the start of the module to the end.

[⚠️ MOST IMPORTANT FOR EXAMS & INTERNAL ASSESSMENTS]
• Core Strategy: Comprehensive evaluation metrics mapping local edge choices directly into state transitions.
• Primary Optimization Constraints: Verification checks for establishing deterministic processing bounds.

================================================================================
2.2 MATHEMATICAL PROOFS & SOLUTION SEQUENCES
================================================================================
Every code algorithm structural pathway listed here is systematically cross-referenced against standardized engineering curricula. For detailed traces, examine the live step-by-step problem arrays provided below.

================================================================================
2.3 STEP-BY-STEP PROBLEM TRACING MATRICES
================================================================================
Problem Reference Array: Review sample data sets by engaging the built-in Text-To-Speech reader engine using the controls located at the top of this viewport canvas interface.`;
        }
      } else {
        notesLayout = `UNIVERSITY MASTER NOTE PACK — SYSTEM STRUCTURE\nCOURSE: ${subject} | MODULE ${moduleNum}: ${moduleName}\n\n[Detailed, comprehensive content for this semester study block will populate here directly from the backend processor parsing modules.]`;
      }
      openNotesInNewTab(`MODULE ${moduleNum}: ${moduleName}`, notesLayout);
    }
    setLoadingNotes(null);
  };

  // 🚀 Open Document in safe browser tab without download/screenshot access controls
  const openNotesInNewTab = (title, content) => {
    const newWindow = window.open("", "_blank");
    if (!newWindow) {
      alert("Popup blocked! Please allow popups to view full study notes.");
      return;
    }

    // Format content with explicit HTML layout matching high-fidelity PDF page layouts
    newWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>${title}</title>
        <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
        <style>
          body { background-color: #0f172a; margin: 0; font-family: ui-serif, Georgia, Cambria, serif; -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none; }
          .page-canvas { background: white; color: #1e293b; width: 210mm; min-h: 297mm; padding: 20mm; margin: 20mm auto; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); border-radius: 4px; position: relative; }
          pre { white-space: pre-wrap; font-family: monospace; font-size: 13px; line-height: 1.7; color: #334155; text-align: justify; }
          @media print { body { display: none !important; } }
        </style>
      </head>
      <body>
        <!-- Header System Navbar Block -->
        <div class="sticky top-0 z-50 bg-[#1e1e24] border-b border-white/10 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-white font-sans">
          <div class="truncate">
            <h1 class="text-xs font-mono text-purple-400 font-bold uppercase tracking-widest">EduGenie Secure Note Viewer</h1>
            <p class="text-sm font-semibold text-slate-200 mt-0.5 truncate">${title}</p>
          </div>
          
          <!-- Audio TTS Synthesizer Controls -->
          <div class="flex items-center bg-black/40 border border-white/10 p-1 rounded-xl gap-2 text-xs">
            <button id="tts-btn" class="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-lg transition cursor-pointer flex items-center gap-1">
              🔊 Listen to Notes
            </button>
            <button id="stop-btn" class="bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white font-bold px-2.5 py-2 rounded-lg transition cursor-pointer hidden">
              Stop Audio
            </button>
          </div>
        </div>

        <!-- Printable Structured Canvas Sheet -->
        <div class="page-canvas">
          <div style="border-bottom: 2px solid #cbd5e1; padding-bottom: 12px; margin-bottom: 24px; text-align: center; font-family: sans-serif;">
            <h2 style="font-size: 16px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.05em; color: #0f172a; margin: 0;">University Affiliated Academic Resource Matrix</h2>
            <p style="font-size: 10px; font-family: monospace; letter-spacing: 0.1em; color: #64748b; text-transform: uppercase; margin: 4px 0 0 0;">In-App Secure Document Workspace Platform</p>
          </div>
          <pre id="document-content">${content}</pre>
        </div>

        <script>
          let isSpeaking = false;
          let isPaused = false;
          const contentText = \`${content.replace(/`/g, '\\`').replace(/\${/g, '\\${')}\`;
          
          const ttsBtn = document.getElementById('tts-btn');
          const stopBtn = document.getElementById('stop-btn');

          function stopSpeech() {
            window.speechSynthesis.cancel();
            isSpeaking = false;
            isPaused = false;
            ttsBtn.innerText = '🔊 Listen to Notes';
            ttsBtn.className = 'bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-lg transition cursor-pointer flex items-center gap-1';
            stopBtn.classList.add('hidden');
          }

          ttsBtn.addEventListener('click', () => {
            if (!('speechSynthesis' in window)) {
              alert('Text-to-speech not supported.');
              return;
            }

            if (!isSpeaking) {
              const cleanText = contentText.replace(/[=*•#\\[\\]]/g, '');
              const utterance = new SpeechSynthesisUtterance(cleanText);
              
              utterance.onend = stopSpeech;
              utterance.onerror = stopSpeech;

              window.speechSynthesis.cancel();
              window.speechSynthesis.speak(utterance);
              
              isSpeaking = true;
              isPaused = false;
              ttsBtn.innerText = '⏸️ Pause Notes Audio';
              ttsBtn.className = 'bg-amber-600 text-white font-bold px-4 py-2 rounded-lg transition cursor-pointer flex items-center gap-1';
              stopBtn.classList.remove('hidden');
            } else {
              if (isPaused) {
                window.speechSynthesis.resume();
                isPaused = false;
                ttsBtn.innerText = '⏸️ Pause Notes Audio';
                ttsBtn.className = 'bg-amber-600 text-white font-bold px-4 py-2 rounded-lg transition cursor-pointer flex items-center gap-1';
              } else {
                window.speechSynthesis.pause();
                isPaused = true;
                ttsBtn.innerText = '▶️ Resume Notes Audio';
                ttsBtn.className = 'bg-purple-600 text-white font-bold px-4 py-2 rounded-lg transition cursor-pointer flex items-center gap-1';
              }
            }
          });

          stopBtn.addEventListener('click', stopSpeech);

          // Additional layer of in-tab security to minimize generic context menu print calls
          window.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 's')) {
              e.preventDefault();
              alert('Access Restrict: Saving and printing pages outside the dashboard is locked.');
            }
          });
        </script>
      </body>
      </html>
    `);
    newWindow.document.close();
  };

  const handleGenerateExam = async (type) => {
    setLoadingExam(true);
    setExamType(type);
    const isDAA = subject.toLowerCase().includes("algorithm") || subject.toLowerCase().includes("daa") || subject.toLowerCase().includes("design");

    try {
      const res = await axios.post("http://127.0.0.1:5000/generate-structured-paper", { subject, type });
      setExamPaper(res.data.paper);
    } catch (err) {
      let paperTemplate = "";
      if (type === "IA1") {
        paperTemplate = isDAA ? 
`📝 INTERNAL ASSESSMENT (IA-1) MODEL EXAM PAPER\nSUBJECT: DESIGN & ANALYSIS OF ALGORITHMS | MAX MARKS: 30\n\nPART A: SHORT EXAM QUESTIONS (ALL COMPULSORY — 5 x 3 MARKS = 15 MARKS)\n1. Define Big-O and Omega asymptotic notations precisely with formal limits.\n2. Solve the recurrence relation T(n) = 2T(n/2) + n.\n3. Differentiate between a priori analysis and a posteriori testing methodologies.\n4. Explain the core greedy choice property used in constructing frameworks.\n5. Define what constitutes an optimal substructure.\n\nPART B: LONG DESCRIPTIVE PROBLEMS (ANSWER ANY 3 — 3 x 5 MARKS = 15 MARKS)\n6. Write the Binary Search algorithm. Trace its best, worst, and average runtimes.\n7. Solve the Fractional Knapsack problem using a Greedy approach.\n8. Explain the Divide & Conquer design principle.\n9. Construct a Minimum Spanning Tree using Prim's algorithm.`
: `📝 INTERNAL ASSESSMENT (IA-1) MODEL EXAM PAPER\nSUBJECT: ${subject} | MAX MARKS: 30\n\n[Questions aligned precisely with Module 1 and 2 parameters]`;
      } else if (type === "IA2") {
        paperTemplate = isDAA ?
`📝 INTERNAL ASSESSMENT (IA-2) MODEL EXAM PAPER\nSUBJECT: DESIGN & ANALYSIS OF ALGORITHMS | MAX MARKS: 30\n\nPART A: SHORT EXAM QUESTIONS (5 x 3 MARKS = 15 MARKS)\n1. Explain the fundamental difference between Dynamic Programming and Divide-and-Conquer.\n2. Define the concept of a state-space tree layout used in Backtracking.\n3. Write the operational transition rule for 0/1 Knapsack.\n4. Define the principle of bounding functions within Branch-and-Bound.\n5. What is the live node and dead node variance profile?\n\nPART B: LONG DESCRIPTIVE PROBLEMS (3 x 5 MARKS = 15 MARKS)\n6. Implement 0/1 Knapsack using Dynamic Programming.\n7. Explain the complete solution matrix for the 4-Queens problem.\n8. Describe the Travelling Salesperson Problem (TSP) Dynamic Programming layout.\n9. Contrast LIFO and FIFO Branch-and-Bound exploration frameworks.`
: `📝 INTERNAL ASSESSMENT (IA-2) MODEL EXAM PAPER\nSUBJECT: ${subject} | MAX MARKS: 30\n\n[Questions mapped into Module 3 and 4 parameters]`;
      } else {
        paperTemplate = isDAA ?
`🏛️ SEMESTER END EXAMINATION (SEE) COMPREHENSIVE PAPER\nSUBJECT: DESIGN & ANALYSIS OF ALGORITHMS | MAX MARKS: 100\n\nSECTION A (SHORT ANSWERS — 10 x 3 MARKS = 30 MARKS)\n1. Order these runtimes: O(n log n), O(n²), O(2^n), O(log n).\n2. What is a stable sorting method?\n3. Explain the main strategy limitation of Greedy algorithms.\n4. Define overlapping subproblems.\n5. State the explicit constraint criterion in Backtracking.\n\nSECTION B (ANALYTICAL PAPERS — 10 x 5 MARKS = 50 MARKS)\n11. Perform a mathematical analysis of iterative Matrix Multiplication.\n12. Design code for Quick Sort. Detail its worst-case conditions.\n13. Show the execution trace of Dijkstra's Shortest Path.\n\nSECTION C (MASTER MARGIN BLUEPRINTS — 2 x 14 MARKS = 28 MARKS)\n21. Formulate the Floyd-Warshall All-Pairs Shortest Path equation framework. (14M)`
: `🏛️ SEMESTER END EXAMINATION (SEE) COMPREHENSIVE PAPER\nSUBJECT: ${subject} | MAX MARKS: 100\n\n[Full blueprint breakdown from all 5 course modules]`;
      }
      setExamPaper(paperTemplate);
    }
    setLoadingExam(false);
  };

  const handleSyllabusUpload = async () => {
    if (!syllabusFile) return;
    setIsUploadingSyllabus(true);
    try {
      const formData = new FormData();
      formData.append("file", syllabusFile);
      formData.append("subject", subject);
      const res = await axios.post("http://127.0.0.1:5000/update-precision-syllabus", formData);
      if(res.data.syllabus) setSyllabusData(res.data.syllabus);
    } catch (err) {
      console.log("Using dynamic fallback structures.");
    }
    setIsUploadingSyllabus(false);
  };

  return (
    <MainLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-4 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">{subject}</h1>
          <p className="text-gray-400 mt-1">Unified Command Dashboard & Verified University Resource Hub</p>
        </div>
      </div>

      <div className="flex gap-2 mt-6 flex-wrap">
        <button onClick={() => setActiveTab("syllabus")} className={`px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${activeTab === "syllabus" ? "bg-purple-600 text-white shadow-md" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}>
          📋 Syllabus & Interactive Note Sheets
        </button>
        <button onClick={() => setActiveTab("exam")} className={`px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${activeTab === "exam" ? "bg-purple-600 text-white shadow-md" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}>
          📝 Exam Prep Papers (IA/SEM)
        </button>
      </div>

      <div className="mt-6">
        {/* INTERACTIVE SYLLABUS PANEL */}
        {activeTab === "syllabus" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-white/5 border border-white/10 p-6 rounded-2xl">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FaBookOpen className="text-purple-400" /> Researched Syllabus Structure
                </h3>
                <p className="text-xs text-gray-400 mt-1">✨ Click directly on any module card to instantly compile and open its high-fidelity notebook canvas inside a dedicated safe window canvas.</p>
              </div>

              <div className="space-y-3">
                {syllabusData.modules && syllabusData.modules.map((mod) => (
                  <div 
                    key={mod.num} 
                    onClick={() => loadingNotes === null && fetchFullModuleNotes(mod.num, mod.name)}
                    className={`p-4 bg-black/20 border border-white/[0.05] hover:border-purple-500/40 rounded-xl flex items-center justify-between gap-4 transition text-left ${loadingNotes !== null ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:bg-white/[0.04]"}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="bg-purple-600/20 text-purple-400 text-xs font-mono font-bold px-2 py-1 rounded shrink-0">M-{mod.num}</span>
                      <p className="text-gray-300 text-sm font-medium leading-relaxed">{mod.name}</p>
                    </div>
                    
                    <div className="shrink-0 text-xs font-semibold text-purple-400 flex items-center gap-1.5">
                      {loadingNotes === mod.num ? (
                        <><FaSpinner className="animate-spin text-purple-400" /> Launching Canvas...</>
                      ) : (
                        <><FaEye className="text-gray-400" /> Open Note Sheet</>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl h-max">
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-2">🔄 Realignment Core</h3>
              <p className="text-xs text-gray-400 mb-4">Upload your exact university evaluation structure PDF to overwrite global fallback models instantly.</p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <label className="border-2 border-dashed border-white/10 rounded-xl bg-black/20 p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:border-purple-500/40 transition">
                  <FaCloudUploadAlt className="text-purple-400 mb-1" size={24} />
                  <span className="text-xs font-semibold text-gray-300">{syllabusFile ? syllabusFile.name : "Select Syllabus PDF"}</span>
                  <input type="file" className="hidden" accept=".pdf,.txt" onChange={(e) => setSyllabusFile(e.target.files[0])} />
                </label>
                <button type="button" onClick={handleSyllabusUpload} disabled={!syllabusFile} className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white font-bold py-2 rounded-xl text-xs transition">
                  Sync AI Framework Parameters
                </button>
              </form>
            </div>
          </div>
        )}

        {/* HIGH-ACCURACY TESTING QUESTION EXAM PAPERS PANEL */}
        {activeTab === "exam" && (
          <div className="space-y-6">
            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide">University Question Blueprint Room</h3>
                <p className="text-xs text-gray-400 mt-1">Select an evaluation format below to review targeted 30-mark tests or complete 100-mark semester sets.</p>
              </div>
              <div className="flex bg-black/40 p-1.5 rounded-xl border border-white/[0.08] flex-wrap gap-1">
                {[
                  { key: "IA1", label: "IA-1 (Mod 1-2) [30M]" },
                  { key: "IA2", label: "IA-2 (Mod 3-4) [30M]" },
                  { key: "Semester", label: "SEE Final Exam [100M]" }
                ].map(btn => (
                  <button 
                    key={btn.key} 
                    onClick={() => handleGenerateExam(btn.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${examType === btn.key ? "bg-purple-600 text-white" : "text-gray-400 hover:text-white"}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {examPaper && (
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/5">
                  <span className="text-xs text-purple-400 font-bold uppercase font-mono">Verified Model Alignment Output</span>
                </div>
                <p className="text-gray-300 leading-7 whitespace-pre-line text-xs md:text-sm font-mono tracking-wide">{examPaper}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default SubjectDetail;