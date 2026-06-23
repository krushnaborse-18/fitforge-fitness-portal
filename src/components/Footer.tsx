import { Dumbbell, Instagram, Twitter, Youtube, ArrowUp } from "lucide-react";

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className={`py-12 border-t font-sans transition-all duration-300 ${
      isDarkMode 
        ? "bg-dark-black border-white/5 text-gray-400" 
        : "bg-white border-black/5 text-gray-500"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Split */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 pb-8 border-b border-white/5">
          
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-neon-green rounded-xs flex items-center justify-center rotate-45">
              <div className={`w-3 h-3 rotate-[-45deg] ${isDarkMode ? "bg-black" : "bg-white"}`}></div>
            </div>
            <span className="font-display font-black text-xl tracking-tighter italic">
              <span className={isDarkMode ? "text-white" : "text-gray-900"}>FITFORGE</span>
            </span>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold tracking-wide">
            <a href="#home" className="hover:text-neon-green transition-colors">Home</a>
            <a href="#programs" className="hover:text-neon-green transition-colors">Programs</a>
            <a href="#trainers" className="hover:text-neon-green transition-colors">Trainers</a>
            <a href="#pricing" className="hover:text-neon-green transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-neon-green transition-colors">Contact</a>
          </div>

          {/* Back to top item */}
          <button
            onClick={handleScrollTop}
            title="Scroll To Top"
            className="p-3 rounded-full hover:bg-neon-green/10 text-neon-green transition-colors cursor-pointer border border-neon-green/20"
          >
            <ArrowUp size={16} />
          </button>
        </div>

        {/* Bottom Split */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 space-y-4 sm:space-y-0 text-xs text-gray-400">
          <div>
            <span>© {currentYear} FitForge Gymnasium LLC. All Rights Reserved.</span>
          </div>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Terms & Stances</a>
            <a href="#sitemap" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
