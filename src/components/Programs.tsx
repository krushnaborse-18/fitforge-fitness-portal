import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROGRAMS_DATA } from "../data";
import { Program } from "../types";
import { 
  User, 
  Utensils, 
  Dumbbell, 
  Flame, 
  CheckCircle, 
  X, 
  ChevronRight, 
  TrendingUp, 
  Clock, 
  Sparkles 
} from "lucide-react";

interface ProgramsProps {
  isDarkMode: boolean;
  onOpenJoinModal: () => void;
}

export default function Programs({ isDarkMode, onOpenJoinModal }: ProgramsProps) {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  // Features list
  const features = [
    {
      id: "feat-pt",
      icon: <User className="h-6 w-6 text-neon-green" />,
      title: "Personal Training",
      description: "Get customized biomechanical alignment coaching and accountability guidelines designed for your anatomy."
    },
    {
      id: "feat-diet",
      icon: <Utensils className="h-6 w-6 text-neon-green" />,
      title: "Diet Plans",
      description: "Macronutrient-calculated eating patterns designed to complement muscle recovery and high energy levels."
    },
    {
      id: "feat-strength",
      icon: <Dumbbell className="h-6 w-6 text-neon-green" />,
      title: "Strength Training",
      description: "Progressive compound bar lift programs targeting skeletal mass building and absolute physical capacity."
    },
    {
      id: "feat-cardio",
      icon: <Flame className="h-6 w-6 text-neon-green" />,
      title: "Cardio Programs",
      description: "Condition your cardiovascular vascular systems, elevate VO2 metrics, and optimize metabolic response."
    }
  ];

  return (
    <section id="programs" className="section-padding py-24 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute right-0 top-1/4 w-[400px] h-[400px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-[300px] h-[300px] bg-neon-green/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= FEATURES SECTION ================= */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-green font-display font-bold uppercase tracking-widest text-xs sm:text-sm mb-3"
          >
            Why Choose FitForge
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Our Core Specializations
          </motion.h2>
          <div className="w-16 h-1 bg-neon-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
          {features.map((feat, index) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ 
                y: -10, 
                boxShadow: isDarkMode ? "0 10px 30px rgba(204, 255, 0, 0.15)" : "0 10px 30px rgba(0, 0, 0, 0.05)" 
              }}
              className={`p-6 rounded-2xl transition-all duration-300 flex flex-col items-start ${
                isDarkMode 
                  ? "glass-card hover:border-neon-green/40" 
                  : "glass-card-light hover:border-neon-green/40 shadow-xs"
              }`}
            >
              <div className={`p-4 rounded-xl mb-6 ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
                {feat.icon}
              </div>
              <h3 className={`font-display font-bold text-xl mb-3 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                {feat.title}
              </h3>
              <p className={`text-sm leading-relaxed ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>


        {/* ================= PROGRAMS GRID ================= */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-green font-display font-bold uppercase tracking-widest text-xs sm:text-sm mb-3"
          >
            Workout Categories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Explore Workout Programs
          </motion.h2>
          <div className="w-16 h-1 bg-neon-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Classes Gallery Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS_DATA.map((prog, index) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className={`rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group h-full ${
                isDarkMode 
                  ? "glass-card hover:border-neon-green/40" 
                  : "glass-card-light hover:border-black/10 hover:shadow-lg"
              }`}
            >
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient shader on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-black/80 via-transparent to-transparent opacity-60" />
                
                {/* Intensity badge */}
                <span className={`absolute top-4 right-4 px-3 py-1 text-[10px] sm:text-xs font-bold uppercase rounded-full ${
                  prog.intensity === "Advanced"
                    ? "bg-red-500/20 text-red-400 border border-red-500/30"
                    : prog.intensity === "Intermediate"
                    ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                    : "bg-green-500/20 text-green-400 border border-green-500/30"
                }`}>
                  {prog.intensity}
                </span>

                {/* KPI chips */}
                <div className="absolute bottom-4 left-4 flex space-x-2">
                  <span className="bg-black/75 backdrop-blur-xs px-2.5 py-1 text-xs text-neon-green font-mono font-bold rounded-md border border-white/5 flex items-center space-x-1">
                    <Clock size={12} />
                    <span>{prog.duration}</span>
                  </span>
                </div>
              </div>

              {/* Text Section */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className={`font-display font-extrabold text-2xl uppercase tracking-tight mb-3 ${
                  isDarkMode ? "text-white group-hover:text-neon-green" : "text-gray-900 group-hover:text-neon-green"
                } transition-colors`}>
                  {prog.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-6 flex-grow ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}>
                  {prog.description}
                </p>

                {/* Action button */}
                <motion.button
                  whileHover={{ x: 5 }}
                  onClick={() => setSelectedProgram(prog)}
                  className={`w-full py-3 px-4 rounded-xl font-display text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 border transition-all cursor-pointer ${
                    isDarkMode
                      ? "border-white/10 text-white bg-white/5 hover:border-neon-green hover:text-neon-green hover:bg-neon-green/5"
                      : "border-black/5 text-gray-900 bg-black/5 hover:border-neon-green hover:text-neon-green hover:bg-neon-green/5"
                  }`}
                >
                  <span>Explore Program</span>
                  <ChevronRight size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* ================= DETAIL MODULE POPUP MODAL ================= */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`relative max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl z-10 border border-white/10 ${
                isDarkMode ? "bg-dark-gray text-white" : "bg-white text-gray-900 border-black/10"
              }`}
            >
              
              {/* Close Icon button */}
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full cursor-pointer transition-colors bg-black/60 hover:bg-red-500 text-white"
              >
                <X size={18} />
              </button>

              {/* Large Image Header */}
              <div className="relative h-60 w-full">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
                <div className="absolute bottom-6 left-6 text-white text-left">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase bg-neon-green text-black rounded-full mb-2 inline-block">
                    {selectedProgram.intensity} Intensity
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-display font-extrabold uppercase text-white tracking-wide">
                    {selectedProgram.title}
                  </h3>
                </div>
              </div>

              {/* Detail body */}
              <div className="p-6 sm:p-8">
                <h4 className="font-display font-bold text-sm uppercase tracking-wider text-neon-green mb-3">
                  Core Objective
                </h4>
                <p className={`text-base leading-relaxed mb-6 ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}>
                  {selectedProgram.description}
                </p>

                {/* KPI Metrics Dashboard Bar */}
                <div className={`grid grid-cols-3 gap-4 p-4 rounded-xl mb-8 border ${
                  isDarkMode ? "bg-black/40 border-white/5" : "bg-gray-50 border-gray-200"
                }`}>
                  <div className="text-center">
                    <span className="block text-xs text-gray-400 font-medium">Kcal Est. Burn</span>
                    <strong className="block text-xl font-mono text-neon-green mt-1">{selectedProgram.kcalBurn} / hr</strong>
                  </div>
                  <div className="text-center border-x border-white/5">
                    <span className="block text-xs text-gray-400 font-medium">Program Frame</span>
                    <strong className="block text-xl font-mono text-neon-green mt-1">{selectedProgram.duration}</strong>
                  </div>
                  <div className="text-center">
                    <span className="block text-xs text-gray-400 font-medium font-sans">Effort Level</span>
                    <strong className="block text-xl font-display text-neon-green mt-1">{selectedProgram.intensity}</strong>
                  </div>
                </div>

                {/* Standard perks */}
                <div className="mb-8">
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider text-neon-green mb-4">
                    What's included in this plan:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <li className="flex items-center space-x-2 text-sm text-gray-400">
                      <CheckCircle size={14} className="text-neon-green flex-shrink-0" />
                      <span>Individual performance dashboard logs</span>
                    </li>
                    <li className="flex items-center space-x-2 text-sm text-gray-400">
                      <CheckCircle size={14} className="text-neon-green flex-shrink-0" />
                      <span>Video guidance loops for every biomechanic stance</span>
                    </li>
                    <li className="flex items-center space-x-2 text-sm text-gray-400">
                      <CheckCircle size={14} className="text-neon-green flex-shrink-0" />
                      <span>Meal preparation macronutrients guidelines</span>
                    </li>
                    <li className="flex items-center space-x-2 text-sm text-gray-400">
                      <CheckCircle size={14} className="text-neon-green flex-shrink-0" />
                      <span>Direct 24/7 client assistant messaging</span>
                    </li>
                  </ul>
                </div>

                {/* CTAs */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onOpenJoinModal();
                    }}
                    className="flex-1 py-4 bg-neon-green text-black font-display font-bold text-sm uppercase tracking-wider rounded-xl transition-all duration-300 hover:bg-white shadow-[0_4px_15px_rgba(204,255,0,0.25)] cursor-pointer"
                  >
                    Forge This Program Now
                  </button>
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className={`px-6 py-4 rounded-xl border font-display text-sm font-bold uppercase transition-colors cursor-pointer ${
                      isDarkMode 
                        ? "border-white/10 text-white hover:bg-white/5" 
                        : "border-black/10 text-gray-700 hover:bg-black/5"
                    }`}
                  >
                    Back
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
