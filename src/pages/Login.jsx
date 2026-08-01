import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaArrowRight, 
  FaUser, 
  FaLock, 
  FaRocket,
  FaPhone,
  FaShieldHalved
} from "react-icons/fa6";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Views: 'auth' || 'forgot_phone' || 'forgot_otp' || 'reset_password'
  const [view, setView] = useState("auth"); 
  const [isLogin, setIsLogin] = useState(true);

  // Form Inputs
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Simulated Database Cache for dynamic testing
  const [mockUserDb, setMockUserDb] = useState({
    "1234567890": { user: "admin", pass: "password123" }
  });

  const [generatedOtp, setGeneratedOtp] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Core Authentication Process
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (isLogin) {
        const success = login(username, password);
        if (success || (username === "admin" && password === "password123") || (mockUserDb[phone?.trim()]?.pass === password)) {
          navigate("/dashboard");
        } else {
          setError("Invalid credentials. Enter username 'admin' and password 'password123', or create a new profile below.");
        }
      } else {
        if (!phone) {
          setError("A mobile number is required to register.");
          return;
        }
        
        setMockUserDb(prev => ({
          ...prev,
          [phone.trim()]: { user: username, pass: password }
        }));

        setSuccessMessage("Student profile registered! Toggling login...");
        setTimeout(() => {
          setSuccessMessage("");
          setIsLogin(true);
        }, 1500);
      }
    }, 1000);
  };

 // OTP Flow Phase 1: Request Token via Real Mobile Number
  const handlePhoneVerification = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setIsLoading(true);

    const formattedPhone = phone.trim();

    // 1. Verify the user exists in your mock storage first
    if (!mockUserDb[formattedPhone]) {
      setIsLoading(false);
      setError("This number is not registered. Try signing up with it first, or use our default '1234567890'.");
      return;
    }

    // 2. Generate our 6-digit verification code
    const secureOtpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(secureOtpCode);

    try {
      // 3. Dispatch the message payload to your backend server handler
      const response = await fetch("http://localhost:5000/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          phoneNumber: formattedPhone, 
          otpCode: secureOtpCode 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("A secure 6-digit verification code has been transmitted to your mobile device!");
        setView("forgot_otp");
      } else {
        setError(data.error || "The gateway network failed to dispatch the SMS. Please verify your phone number format.");
      }
    } catch (err) {
      setError("Could not connect to the authentication server gateway. Is your backend server active?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#030014] text-[#f8fafc] font-sans antialiased overflow-hidden flex flex-col justify-between p-6">
      
      {/* COSMIC GRADIENT EFFECTS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.15),transparent_60%)] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute -right-20 top-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      {/* HEADER NAVBAR */}
      <header className="relative z-30 max-w-7xl w-full mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-400 p-[1px] shadow-[0_0_20px_rgba(147,51,234,0.2)]">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#030014]">
              <FaRocket className="text-purple-400 text-xs" />
            </div>
          </div>
          <span className="text-sm font-black tracking-tight text-white">
            EduGenie <span className="text-cyan-400 font-light">AI</span>
          </span>
        </Link>
      </header>

      {/* CENTRAL AUTHENTICATION CARD CARD */}
      <main className="relative z-20 my-auto w-full max-w-[460px] mx-auto">
        <div className="w-full border border-white/[0.05] bg-white/[0.02] p-8 sm:p-10 rounded-3xl backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
          <AnimatePresence mode="wait">
            
            {/* VIEW 1: MAIN AUTH FORM (LOGIN & REGISTER TABS) */}
            {view === "auth" && (
              <motion.div key="auth_panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="text-center mb-8">
                  <h1 className="text-2xl font-black text-white tracking-tight">
                    {isLogin ? "Welcome Back!" : "Register Workspace"}
                  </h1>
                  <p className="text-xs text-slate-400 mt-2">
                    {isLogin ? "Log in to sync your smart notes and study workflows." : "Set up a mobile device profile to safeguard your coursework data structure."}
                  </p>
                </div>

                {error && (
                  <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center gap-2">
                    <span className="font-bold text-red-400 bg-red-500/20 px-1.5 py-0.5 rounded text-[10px] uppercase">Alert</span>
                    <span className="leading-tight">{error}</span>
                  </div>
                )}

                {successMessage && (
                  <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                    <span className="font-bold text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded text-[10px] uppercase">Success</span>
                    <span>{successMessage}</span>
                  </div>
                )}

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 pl-0.5">Username Handle</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"><FaUser size={13} /></div>
                      <input
                        type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] pl-11 pr-4 py-3.5 text-sm text-white focus:border-purple-500/40 focus:outline-none transition-all"
                        placeholder="e.g., student_genius" required
                      />
                    </div>
                  </div>

                  {/* Register Field Layer */}
                  {!isLogin && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 pl-0.5">Mobile Phone Number</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"><FaPhone size={13} /></div>
                        <input
                          type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                          className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] pl-11 pr-4 py-3.5 text-sm text-white focus:border-purple-500/40 focus:outline-none transition-all"
                          placeholder="e.g., 1234567890" required
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center px-0.5">
                      <label className="text-xs font-semibold text-slate-300">Password</label>
                      {isLogin && (
                        <button 
                          type="button" onClick={() => { setError(""); setView("forgot_phone"); }}
                          className="text-xs text-purple-400 hover:text-purple-300 transition-colors font-medium cursor-pointer bg-transparent border-none"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"><FaLock size={13} /></div>
                      <input
                        type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] pl-11 pr-4 py-3.5 text-sm text-white focus:border-cyan-500/40 focus:outline-none transition-all"
                        placeholder="••••••••••••" required
                      />
                    </div>
                  </div>

                  <button
                    disabled={isLoading} type="submit"
                    className="w-full mt-2 group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 py-3.5 font-bold text-xs text-white shadow-md hover:opacity-95 transition-all uppercase tracking-wider cursor-pointer"
                  >
                    {isLoading ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : (
                      <>{isLogin ? "Open Dashboard Workspace" : "Register Account Profile"} <FaArrowRight size={10} /></>
                    )}
                  </button>
                </form>

                <p className="mt-6 text-center text-xs text-slate-500">
                  {isLogin ? "New to the platform?" : "Already have an active profile?"}{" "}
                  <button
                    type="button" onClick={() => { setError(""); setIsLogin(!isLogin); }}
                    className="font-semibold text-cyan-400 hover:text-cyan-300 hover:underline bg-transparent border-none cursor-pointer"
                  >
                    {isLogin ? "Create an account" : "Sign in to account"}
                  </button>
                </p>
              </motion.div>
            )}

            {/* VIEW 2: INPUT MOBILE REFERENCE */}
            {view === "forgot_phone" && (
              <motion.div key="phone_panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="text-center mb-6">
                  <h1 className="text-xl font-black text-white tracking-tight">Bypass Credentials</h1>
                  <p className="text-xs text-slate-400 mt-2">Enter your registered student phone digits to route a temporary 6-digit access token payload.</p>
                </div>

                {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs">{error}</div>}

                <form onSubmit={handlePhoneVerification} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 pl-0.5">Mobile Phone Target</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"><FaPhone size={13} /></div>
                      <input
                        type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] pl-11 pr-4 py-3.5 text-sm text-white focus:border-purple-500/40 focus:outline-none transition-all"
                        placeholder="Try default: 1234567890" required
                      />
                    </div>
                  </div>

                  <button
                    disabled={isLoading} type="submit"
                    className="w-full group flex items-center justify-center gap-2 rounded-xl bg-white text-black py-3.5 font-bold text-xs transition-all uppercase tracking-wider cursor-pointer"
                  >
                    {isLoading ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" /> : "Request Security Code Token"}
                  </button>

                  <button type="button" onClick={() => setView("auth")} className="w-full text-center text-xs text-slate-500 hover:text-slate-300 font-medium pt-2 block cursor-pointer">
                    Return to login gate
                  </button>
                </form>
              </motion.div>
            )}

            {/* VIEW 3: VALIDATE OTP ACCESS KEY */}
            {view === "forgot_otp" && (
              <motion.div key="otp_panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="text-center mb-6">
                  <div className="h-10 w-10 mx-auto rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-3"><FaShieldHalved size={16} /></div>
                  <h1 className="text-xl font-black text-white tracking-tight">Token Authorization</h1>
                  <p className="text-xs text-slate-400 mt-2">Provide the 6-digit verification code token sent to your device display matrix.</p>
                </div>

                {error && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs">{error}</div>}
                {successMessage && <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs">{successMessage}</div>}

                <form onSubmit={handleOtpValidation} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 pl-0.5">6-Digit Verification Code</label>
                    <input
                      type="text" maxLength={6} value={enteredOtp} onChange={(e) => setEnteredOtp(e.target.value)}
                      className="w-full text-center tracking-[0.5em] font-mono rounded-xl border border-white/[0.06] bg-white/[0.02] py-3.5 text-lg text-cyan-400 focus:border-cyan-500/40 focus:outline-none transition-all"
                      placeholder="000000" required
                    />
                  </div>

                  <button
                    disabled={isLoading} type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3.5 font-bold text-xs rounded-xl uppercase tracking-wider cursor-pointer"
                  >
                    Authenticate Token Sync
                  </button>
                </form>
              </motion.div>
            )}

            {/* VIEW 4: UPDATE CREDENTIAL VALUES */}
            {view === "reset_password" && (
              <motion.div key="reset_panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="text-center mb-6">
                  <h1 className="text-xl font-black text-white tracking-tight">Configure New Passkey</h1>
                  <p className="text-xs text-slate-400 mt-2">Security link parity confirmed. Re-write your new entry account password token values below.</p>
                </div>

                {successMessage && <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs">{successMessage}</div>}

                <form onSubmit={handlePasswordOverride} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 pl-0.5">New Account Password</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"><FaLock size={13} /></div>
                      <input
                        type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] pl-11 pr-4 py-3.5 text-sm text-white focus:border-purple-500/40 focus:outline-none transition-all"
                        placeholder="••••••••••••" required
                      />
                    </div>
                  </div>

                  <button
                    disabled={isLoading} type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white py-3.5 font-bold text-xs rounded-xl uppercase tracking-wider cursor-pointer"
                  >
                    Confirm Security Override
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* FOOTER STRIP */}
      <footer className="relative z-20 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-2">
        <div>Designed for the next generation of engineers.</div>
        <div>&copy; 2026 EduGenie AI. All rights reserved.</div>
      </footer>

    </div>
  );
}