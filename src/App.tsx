import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Trainers from "./components/Trainers";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { X, CheckCircle, Sparkles, Trophy, ShieldAlert } from "lucide-react";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  
  // Lead Generation form state
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientGoal, setClientGoal] = useState("Muscle Building");
  const [clientExp, setClientExp] = useState("Beginner");
  
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  // Sync dark class to layout container
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      root.style.backgroundColor = "#050505";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#f9fafb";
    }
  }, [isDarkMode]);

  const handleOpenJoinModal = (planName?: string) => {
    setSelectedPlan(planName || "Pro Pack");
    setRegistrationSuccess(false);
    setIsJoinModalOpen(true);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;

    setIsRegistering(true);

    // Mock athletic sign-up process
    setTimeout(() => {
      setIsRegistering(false);
      setRegistrationSuccess(true);
    }, 1500);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      isDarkMode ? "bg-dark-black text-gray-100" : "bg-gray-50 text-gray-900"
    }`}>
      
      {/* Dynamic Glow Accents in Dark Mode */}
      {isDarkMode && (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-neon-green/5 blur-[150px]" />
          <div className="absolute bottom-[15%] right-[-5%] w-[500px] h-[500px] rounded-full bg-neon-green/3 blur-[180px]" />
        </div>
      )}

      {/* Persistent Sticky Header Element */}
      <Navbar 
        isDarkMode={isDarkMode} 
        setIsDarkMode={setIsDarkMode} 
        onOpenJoinModal={() => handleOpenJoinModal()} 
      />

      {/* Main Container Content */}
      <main className="relative z-10">
        
        {/* Herobox Section */}
        <Hero 
          isDarkMode={isDarkMode} 
          onOpenJoinModal={() => handleOpenJoinModal()} 
        />

        {/* Feature listings & Exercise programs */}
        <Programs 
          isDarkMode={isDarkMode} 
          onOpenJoinModal={handleOpenJoinModal} 
        />

        {/* Coached Profiles & Transformation Slides */}
        <Trainers 
          isDarkMode={isDarkMode} 
        />

        {/* Subscription pricing packages */}
        <Pricing 
          isDarkMode={isDarkMode} 
          onOpenJoinModal={handleOpenJoinModal} 
        />

        {/* Contact panel communication logs & Schematic map */}
        <Contact 
          isDarkMode={isDarkMode} 
        />

      </main>

      {/* Standard brand sitemap footer */}
      <Footer isDarkMode={isDarkMode} />


      {/* ================= LEAD CONSOLIDATION JOIN MODAL ================= */}
      <AnimatePresence>
        {isJoinModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark backing mesh */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsJoinModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Card body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className={`relative max-w-lg w-full rounded-3xl p-6 sm:p-8 overflow-hidden border z-10 shadow-3xl ${
                isDarkMode 
                  ? "bg-dark-gray border-white/10 text-white shadow-[0_0_50px_rgba(204,255,0,0.15)]" 
                  : "bg-white border-black/10 text-gray-900"
              }`}
            >
              {/* Close Button element */}
              <button
                onClick={() => setIsJoinModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full cursor-pointer transition-colors bg-black/60 hover:bg-neon-green hover:text-black text-white"
              >
                <X size={16} />
              </button>

              <AnimatePresence mode="wait">
                {!registrationSuccess ? (
                  <motion.div
                    key="registration-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="text-center mb-6">
                      <div className="inline-flex p-3 rounded-full bg-neon-green/15 text-neon-green mb-3">
                        <Trophy size={24} />
                      </div>
                      <h3 className="font-display font-black text-2xl uppercase tracking-wider">
                        Initiate Transformation
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        Register your parameters to secure coaching slots for the <span className="text-neon-green font-bold">{selectedPlan}</span>.
                      </p>
                    </div>

                    <form onSubmit={handleRegisterSubmit} className="space-y-4">
                      {/* Name input */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 font-display">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Liam sterling"
                          className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-hidden focus:ring-1 focus:ring-neon-green ${
                            isDarkMode 
                              ? "bg-black/40 border border-white/10 text-white" 
                              : "bg-gray-100 border border-gray-200 text-gray-900"
                          }`}
                        />
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 font-display">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="e.g. liam@domain.com"
                          className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-hidden focus:ring-1 focus:ring-neon-green ${
                            isDarkMode 
                              ? "bg-black/40 border border-white/10 text-white" 
                              : "bg-gray-100 border border-gray-200 text-gray-900"
                          }`}
                        />
                      </div>

                      {/* Goals and experience selection info */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 font-display">
                            Primary Goal
                          </label>
                          <select
                            value={clientGoal}
                            onChange={(e) => setClientGoal(e.target.value)}
                            className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-hidden cursor-pointer ${
                              isDarkMode 
                                ? "bg-black/40 border border-white/10 text-white" 
                                : "bg-gray-100 border border-gray-200 text-gray-900"
                            }`}
                          >
                            <option value="Muscle Building">Muscle Building</option>
                            <option value="Weight Loss">Weight Loss</option>
                            <option value="Stamina Training">Cardio & VO2 Max</option>
                            <option value="Flexibility">Flexibility / Yoga</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5 font-display">
                            Experience Level
                          </label>
                          <select
                            value={clientExp}
                            onChange={(e) => setClientExp(e.target.value)}
                            className={`w-full px-4 py-3 rounded-xl text-sm focus:outline-hidden cursor-pointer ${
                              isDarkMode 
                                ? "bg-black/40 border border-white/10 text-white" 
                                : "bg-gray-100 border border-gray-200 text-gray-900"
                            }`}
                          >
                            <option value="Beginner">Beginner (Level I)</option>
                            <option value="Intermediate">Intermediate (Level II)</option>
                            <option value="Advanced">Advanced (Level III)</option>
                          </select>
                        </div>
                      </div>

                      {/* Selected plan placeholder */}
                      <div className={`p-3 rounded-xl border flex items-center justify-between ${
                        isDarkMode ? "bg-black/40 border-white/5" : "bg-gray-50 border-gray-200"
                      }`}>
                        <span className="text-xs text-gray-400">Subscription Tier Requested:</span>
                        <span className="text-xs font-bold text-neon-green uppercase tracking-wider font-display">
                          {selectedPlan}
                        </span>
                      </div>

                      {/* Join verification trigger */}
                      <motion.button
                        type="submit"
                        disabled={isRegistering}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 text-xs font-bold uppercase tracking-wider rounded-xl bg-neon-green text-black hover:bg-white transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-[0_5px_15px_rgba(204,255,0,0.25)]"
                      >
                        {isRegistering ? (
                          <span className="inline-block w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                        ) : (
                          <>
                            <span>Register My Ranks</span>
                            <Sparkles size={14} className="fill-black" />
                          </>
                        )}
                      </motion.button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-6"
                  >
                    <div className="inline-flex p-4 rounded-full bg-neon-green/20 text-neon-green mb-4 animate-bounce">
                      <CheckCircle size={36} />
                    </div>
                    
                    <h3 className="font-display font-black text-3xl uppercase tracking-wider text-neon-green mb-1">
                      Welcome Elite, {clientName}!
                    </h3>
                    <p className={`text-sm mb-6 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      Your custom FitForge profile has been processed for the <strong className="text-neon-green text-shadow-neon">{selectedPlan}</strong>.
                    </p>

                    {/* Elite Personal Recommendations AI-style readout box */}
                    <div className={`text-left p-6 rounded-2xl border text-sm space-y-4 mb-6 ${
                      isDarkMode ? "bg-black/55 border-white/5" : "bg-gray-50 border-gray-200"
                    }`}>
                      <h4 className="font-display font-bold text-xs uppercase tracking-widest text-neon-green border-b border-white/5 pb-2 flex items-center space-x-2">
                        <Sparkles size={12} className="fill-neon-green" />
                        <span>Instant Forge Strategy Report for {clientExp}s:</span>
                      </h4>
                      <p className={`text-xs leading-relaxed ${isDarkMode ? "text-gray-400" : "text-gray-700"}`}>
                        Since your target metric is <strong className="text-white">{clientGoal}</strong>:
                      </p>
                      <ul className="space-y-2 text-xs">
                        <li className="flex items-start space-x-2">
                          <span className="text-neon-green">•</span>
                          <span>Adjust caloric intakes (Target macros: 40% protein, 35% carb, 25% fats)</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-neon-green">•</span>
                          <span>Focus strictly on mechanical compounds: squats, chest press, and deadlifts</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-neon-green">•</span>
                          <span>An elite FitForge coach will call your inbox ({clientEmail}) today.</span>
                        </li>
                      </ul>
                    </div>

                    <button
                      onClick={() => setIsJoinModalOpen(false)}
                      className="w-full py-4 text-xs font-bold uppercase bg-neon-green text-black rounded-xl hover:bg-white transition-colors cursor-pointer"
                    >
                      Acknowledge & Close
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
