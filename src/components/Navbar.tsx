import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dumbbell, Menu, X, Sun, Moon } from "lucide-react";

interface NavbarProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  onOpenJoinModal: () => void;
}

export default function Navbar({ isDarkMode, setIsDarkMode, onOpenJoinModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Programs", id: "programs" },
    { name: "Trainers", id: "trainers" },
    { name: "Pricing", id: "pricing" },
    { name: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background morph logic
      setIsScrolled(window.scrollY > 50);

      // Simple active link detection based on section visibility
      const scrollPos = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? isDarkMode
            ? "bg-dark-black/85 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-white/85 backdrop-blur-md border-b border-black/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.05)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <motion.div
              whileHover={{ rotate: 135, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 250, damping: 12 }}
              className="w-8 h-8 bg-neon-green rounded-xs flex items-center justify-center rotate-45"
            >
              <div className={`w-4 h-4 rotate-[-45deg] ${isDarkMode ? "bg-black" : "bg-white"}`}></div>
            </motion.div>
            <span className="font-display font-black text-2xl tracking-tighter italic">
              FITFORGE
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative font-sans text-sm font-semibold tracking-wide transition-colors duration-250 cursor-pointer ${
                  activeSection === item.id
                    ? "text-neon-green"
                    : isDarkMode
                    ? "text-gray-300 hover:text-white"
                    : "text-gray-700 hover:text-black"
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-neon-green rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Global CTAs & Theme Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Theme Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full cursor-pointer transition-colors ${
                isDarkMode 
                  ? "bg-gray-900 border border-white/10 hover:bg-gray-800 text-yellow-400" 
                  : "bg-gray-100 border border-black/5 hover:bg-gray-200 text-indigo-600"
              }`}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>

            {/* CTA Button */}
            <motion.button
              id="nav-join-button"
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(204, 255, 0, 0.45)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenJoinModal}
              className="px-5 py-2 rounded-full font-display text-xs font-bold uppercase tracking-wider bg-neon-green text-black transition-colors hover:bg-white duration-200 cursor-pointer"
            >
              Start Today
            </motion.button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center space-x-3 md:hidden">
            {/* Theme Toggle for Mobile */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full cursor-pointer transition-colors ${
                isDarkMode 
                  ? "bg-gray-900 border border-white/10 text-yellow-400" 
                  : "bg-gray-100 border border-black/5 text-indigo-600"
              }`}
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Hamburger button */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${
                isDarkMode ? "hover:bg-gray-800 text-white" : "hover:bg-gray-100 text-black"
              }`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={`md:hidden overflow-hidden border-t ${
              isDarkMode 
                ? "bg-dark-black border-white/10" 
                : "bg-white border-black/5"
            }`}
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left py-2.5 px-3 rounded-lg text-base font-semibold tracking-wide ${
                    activeSection === item.id
                      ? "bg-neon-green/10 text-neon-green"
                      : isDarkMode
                      ? "text-gray-300 hover:bg-gray-900/50"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenJoinModal();
                  }}
                  className="w-full py-3 rounded-xl font-display text-sm font-bold uppercase tracking-wider bg-neon-green text-black hover:bg-white text-center transition-colors block"
                >
                  Start Today
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
