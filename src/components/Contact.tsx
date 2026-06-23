import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Instagram, 
  Twitter, 
  Youtube, 
  Map 
} from "lucide-react";

interface ContactProps {
  isDarkMode: boolean;
}

export default function Contact({ isDarkMode }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("General Support");
  
  const [formSent, setFormSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState("");

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!name || !email || !message) {
      setErrorText("Please complete all fields.");
      return;
    }

    // Basic email pattern validate
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorText("Please provide a valid email address.");
      return;
    }

    setIsSubmitting(true);

    // Mock network transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSent(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black/5">
      
      {/* Absolute Ambient Background Lights */}
      <div className="absolute left-0 bottom-1/4 w-[300px] h-[300px] bg-neon-green/3 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20 animate-reveal">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-green font-display font-bold uppercase tracking-widest text-xs sm:text-sm mb-3"
          >
            Reach Us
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
            Connect With FitForge
          </motion.h2>
          <div className="w-16 h-1 bg-neon-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT PANEL: Contact Details & Map Mockup */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            
            {/* Info details box */}
            <div className={`p-8 rounded-2xl relative overflow-hidden text-left ${
              isDarkMode ? "glass-card" : "glass-card-light shadow-xs"
            }`}>
              <h3 className={`font-display font-black text-2xl uppercase tracking-wider mb-6 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}>
                General Coordinates
              </h3>

              <div className="space-y-6">
                
                {/* Email row */}
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 rounded-xl bg-neon-green/10 text-neon-green">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 font-bold uppercase font-display tracking-widest">Email</span>
                    <a href="mailto:active-support@fitforge.com" className={`text-base font-semibold hover:text-neon-green transition-colors mt-0.5 block ${
                      isDarkMode ? "text-gray-100" : "text-gray-800"
                    }`}>
                      active-support@fitforge.com
                    </a>
                  </div>
                </div>

                {/* Phone row */}
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 rounded-xl bg-neon-green/10 text-neon-green">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 font-bold uppercase font-display tracking-widest">Phone</span>
                    <a href="tel:+15557902521" className={`text-base font-semibold hover:text-neon-green transition-colors mt-0.5 block ${
                      isDarkMode ? "text-gray-100" : "text-gray-800"
                    }`}>
                      +1 (555) 790-2521
                    </a>
                  </div>
                </div>

                {/* Location row */}
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 rounded-xl bg-neon-green/10 text-neon-green">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 font-bold uppercase font-display tracking-widest">Location</span>
                    <span className={`text-base font-semibold mt-0.5 block ${
                      isDarkMode ? "text-gray-100" : "text-gray-800"
                    }`}>
                      Gym District, 500 Neon Blvd, Los Angeles, CA
                    </span>
                  </div>
                </div>

              </div>

              {/* Social networking connections */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <span className="block text-xs text-gray-400 font-bold uppercase font-display tracking-widest mb-4">Follow Our Channel</span>
                <div className="flex space-x-3">
                  <motion.a
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(204, 255, 0, 0.2)" }}
                    href="https://instagram.com" target="_blank" rel="noreferrer"
                    className={`p-3 rounded-full text-neon-green ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}
                  >
                    <Instagram size={16} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(204, 255, 0, 0.2)" }}
                    href="https://twitter.com" target="_blank" rel="noreferrer"
                    className={`p-3 rounded-full text-neon-green ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}
                  >
                    <Twitter size={16} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(204, 255, 0, 0.2)" }}
                    href="https://youtube.com" target="_blank" rel="noreferrer"
                    className={`p-3 rounded-full text-neon-green ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}
                  >
                    <Youtube size={16} />
                  </motion.a>
                </div>
              </div>

            </div>

            {/* Map Mockup Placeholder Section */}
            <div className={`p-6 rounded-2xl relative overflow-hidden flex flex-col text-left ${
              isDarkMode ? "glass-card" : "glass-card-light shadow-xs"
            }`}>
              <div className="flex items-center space-x-2 text-neon-green mb-4">
                <Map size={18} />
                <span className="font-display font-bold text-xs uppercase tracking-widest">Our Campus Map</span>
              </div>
              
              {/* Premium Dark Tech Map SVG Mockup */}
              <div className="h-44 rounded-xl bg-neutral-950 relative overflow-hidden border border-white/5 flex items-center justify-center group">
                {/* Abstract grid lines simulating a night map */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ccff00_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Stylized custom roads */}
                <div className="absolute top-1/2 left-0 w-full h-[3px] bg-neutral-800 transform -rotate-12" />
                <div className="absolute top-0 left-1/3 w-[3px] h-full bg-neutral-800 transform rotate-12" />
                <div className="absolute top-10 left-0 w-full h-[2px] bg-neutral-800" />
                
                {/* Interactive Glowing Gym Target Radar */}
                <div className="absolute top-[45%] left-[45%] flex items-center justify-center">
                  <span className="absolute w-8 h-8 rounded-full bg-neon-green/30 animate-ping" />
                  <span className="absolute w-4 h-4 rounded-full bg-neon-green/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neon-green relative z-10 border border-black shadow-[0_0_10px_#ccff00]" />
                </div>
                
                {/* Map Floating HUD Info card */}
                <div className="absolute bottom-3 left-3 right-3 py-1.5 px-3 bg-black/90 backdrop-blur-md rounded-lg border border-white/10 flex items-center justify-between pointer-events-none">
                  <span className="text-[10px] font-mono text-gray-300">500 Neon Blvd, LA</span>
                  <span className="text-[10px] uppercase font-display font-bold text-neon-green">FitForge HQ</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: validated communication form */}
          <div className="lg:col-span-7">
            
            <div className={`p-8 rounded-2xl relative text-left ${
              isDarkMode ? "glass-card" : "glass-card-light shadow-xs"
            }`}>
              <h3 className={`font-display font-black text-2xl uppercase tracking-wider mb-2 ${
                isDarkMode ? "text-white" : "text-gray-900"
              }`}>
                Transmit Inquiries
              </h3>
              <p className="text-xs text-gray-400 mb-8">
                Input your training requests. An elite forge coordinator will return email answers inside 12-hours.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="form-name" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-display">
                      Your Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      placeholder="e.g. Liam Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full px-4 py-3.5 rounded-xl text-sm transition-all focus:outline-hidden focus:ring-1 focus:ring-neon-green ${
                        isDarkMode 
                          ? "bg-black/40 border border-white/10 text-white placeholder-gray-500" 
                          : "bg-gray-100 border border-gray-200 text-gray-900 placeholder-gray-400"
                      }`}
                      required
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="form-email" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-display">
                      Email Address
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      placeholder="e.g. liam@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4 py-3.5 rounded-xl text-sm transition-all focus:outline-hidden focus:ring-1 focus:ring-neon-green ${
                        isDarkMode 
                          ? "bg-black/40 border border-white/10 text-white placeholder-gray-500" 
                          : "bg-gray-100 border border-gray-200 text-gray-900 placeholder-gray-400"
                      }`}
                      required
                    />
                  </div>
                </div>

                {/* Subject Selector dropdown */}
                <div>
                  <label htmlFor="form-subject" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-display">
                    Regarding Objective
                  </label>
                  <select
                    id="form-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full px-4 py-3.5 rounded-xl text-sm transition-all focus:outline-hidden focus:ring-1 focus:ring-neon-green cursor-pointer ${
                      isDarkMode 
                        ? "bg-black/40 border border-white/10 text-white" 
                        : "bg-gray-100 border border-gray-200 text-gray-950"
                    }`}
                  >
                    <option value="General Support">General Support & Gym Tour</option>
                    <option value="Personal Coaching Slot">Personal 1-on-1 Coaching Slot</option>
                    <option value="Diet Planning Queries">Macronutrient/Diet Plan Setup</option>
                    <option value="Corporate Membership">Corporate/Teammate Subscription</option>
                  </select>
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="form-message" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 font-display">
                    Detailed Message
                  </label>
                  <textarea
                    id="form-message"
                    rows={5}
                    placeholder="Describe your active health metrics, physical bottlenecks, or goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full px-4 py-3.5 rounded-xl text-sm transition-all focus:outline-hidden focus:ring-1 focus:ring-neon-green ${
                      isDarkMode 
                        ? "bg-black/40 border border-white/10 text-white placeholder-gray-500" 
                        : "bg-gray-100 border border-gray-200 text-gray-900 placeholder-gray-400"
                    }`}
                    required
                  />
                </div>

                {/* Error status panel */}
                {errorText && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                    {errorText}
                  </div>
                )}

                {/* Form transmission complete notification */}
                <AnimatePresence>
                  {formSent && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="p-4 rounded-xl bg-neon-green/10 border border-neon-green/30 text-neon-green text-xs flex items-center space-x-2.5"
                    >
                      <CheckCircle2 size={16} />
                      <span>Message safely transmitted! We will reach you inside 12-hours.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit trigger button */}
                <motion.button
                  id="form-submit-trigger"
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-neon-green text-black hover:bg-white transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-[0_4px_15px_rgba(204,255,0,0.2)] disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <span className="inline-block w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send size={14} />
                    </>
                  )}
                </motion.button>

              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
