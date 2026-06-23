import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Play, TrendingUp, Users, Award, Dumbbell } from "lucide-react";

interface HeroProps {
  isDarkMode: boolean;
  onOpenJoinModal: () => void;
}

function AnimatedCounter({ target, symbol = "", suffix = "", speed = 40 }: { target: number, symbol?: string, suffix?: string, speed?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    const totalDuration = 1500; // ms
    const incrementTime = Math.max(Math.floor(totalDuration / (end / speed)), 10);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / speed);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, speed]);

  return (
    <span>
      {count}
      {symbol}
      {suffix}
    </span>
  );
}

export default function Hero({ isDarkMode, onOpenJoinModal }: HeroProps) {
  const handleExploreClick = () => {
    const el = document.getElementById("programs");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      {/* Background Image with Dark Linear/Radial Gradient Mask */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1600"
          alt="Premium Gym Training"
          className="w-full h-full object-cover object-center scale-105 filter brightness-45 contrast-110 transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
        {/* Glowing glass gradient overlays */}
        <div className={`absolute inset-0 z-10 transition-all duration-300 ${
          isDarkMode 
            ? "bg-gradient-to-t from-dark-black via-dark-black/40 to-dark-black/75" 
            : "bg-gradient-to-t from-grey-50 via-dark-black/50 to-dark-black/80"
        }`} />
        
        {/* Subtle grid patterns */}
        <div className="absolute inset-0 opacity-15 pointer-events-none z-10 bg-[linear-gradient(rgba(204,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-16 sm:py-24">
        {/* Cyberpunk Accent Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6"
        >
          <span className="relative flex h-2 w-2 mr-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
          </span>
          <span className="text-neon-green font-display font-black uppercase tracking-widest text-[10px] sm:text-xs">
            Premium Coaching Now Available
          </span>
        </motion.div>

        {/* Large Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tighter uppercase leading-[0.9] mb-6 select-none"
        >
          Transform Your <span className="text-stroke-neon">Body,</span> <br className="hidden sm:inline" />
          Transform Your <span className="text-neon-green text-shadow-neon">Life.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className={`max-w-3xl mx-auto font-sans text-base sm:text-xl font-medium antialiased mb-10 leading-relaxed ${
            isDarkMode ? "text-gray-300" : "text-gray-200"
          }`}
        >
          Personalized workout plans, nutrition guidance and expert coaching to forge your inner power and aesthetic balance.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-20"
        >
          <motion.button
            id="hero-start-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenJoinModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-bold uppercase tracking-wider bg-neon-green text-black hover:bg-white transition-colors duration-350 cursor-pointer shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:shadow-white"
          >
            Start Today
          </motion.button>

          <motion.button
            id="hero-explore-btn"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExploreClick}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-bold uppercase tracking-wider border border-white/20 hover:border-neon-green hover:text-neon-green transition-all duration-350 bg-white/5 backdrop-blur-sm cursor-pointer"
          >
            Explore Plans
          </motion.button>
        </motion.div>

        {/* Stats Section with beautiful interactive columns */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className={`glass-card p-6 rounded-2xl max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x ${
            isDarkMode 
              ? "border-white/10 divide-white/10" 
              : "border-black/5 divide-black/5 bg-black/90 shadow-2xl"
          }`}
        >
          {/* Stat 1 */}
          <div className="flex flex-col items-center justify-center px-4 py-4 md:py-0">
            <div className="flex items-center space-x-2 text-neon-green mb-1">
              <Users size={18} />
              <span className="font-display font-bold text-xs uppercase tracking-widest text-neon-green">Active Community</span>
            </div>
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              <AnimatedCounter target={10} suffix="K+" speed={1} />
            </h3>
            <p className="text-gray-400 text-xs mt-1">Dedicated fitness members</p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center justify-center px-4 py-4 md:py-0">
            <div className="flex items-center space-x-2 text-neon-green mb-1">
              <Dumbbell size={18} />
              <span className="font-display font-bold text-xs uppercase tracking-widest text-neon-green">Programs</span>
            </div>
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              <AnimatedCounter target={500} suffix="+" speed={15} />
            </h3>
            <p className="text-gray-400 text-xs mt-1">Calibrated routines built</p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center justify-center px-4 py-4 md:py-0">
            <div className="flex items-center space-x-2 text-neon-green mb-1">
              <Award size={18} />
              <span className="font-display font-bold text-xs uppercase tracking-widest text-neon-green">Success Metrics</span>
            </div>
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              <AnimatedCounter target={95} suffix="%" speed={3} />
            </h3>
            <p className="text-gray-400 text-xs mt-1">Aesthetic body transformations</p>
          </div>
        </motion.div>
      </div>

      {/* Cybernetic side scrolling indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[20px] h-[34px] rounded-full border-2 border-white/30 flex justify-center pt-2 cursor-pointer"
          onClick={handleExploreClick}
        >
          <div className="w-[4px] h-[8px] rounded-full bg-neon-green" />
        </motion.div>
      </div>
    </section>
  );
}
