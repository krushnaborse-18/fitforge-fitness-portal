import { motion } from "motion/react";
import { TRAINERS_DATA, TESTIMONIALS_DATA } from "../data";
import { Instagram, Twitter, Linkedin, Star, Quote } from "lucide-react";

interface TrainersProps {
  isDarkMode: boolean;
}

export default function Trainers({ isDarkMode }: TrainersProps) {
  return (
    <section id="trainers" className="py-24 relative overflow-hidden bg-black/5">
      
      {/* Visual neon light backgrounds */}
      <div className="absolute left-0 top-1/3 w-[300px] h-[300px] bg-neon-green/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute right-0 bottom-1/3 w-[400px] h-[400px] bg-neon-green/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= TRAINERS HEADERS ================= */}
        <div className="text-center mb-20 animate-reveal">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-green font-display font-bold uppercase tracking-widest text-xs sm:text-sm mb-3"
          >
            Elite Mentors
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
            Meet Our Expert Coaches
          </motion.h2>
          <div className="w-16 h-1 bg-neon-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Trainers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {TRAINERS_DATA.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className={`rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group ${
                isDarkMode 
                  ? "glass-card hover:border-neon-green/40" 
                  : "glass-card-light hover:shadow-lg hover:border-black/10"
              }`}
            >
              {/* Photo Box */}
              <div className="relative h-96 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glass overlays & Dark bottom shader */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-black via-transparent to-transparent opacity-85" />

                {/* Experience Badge */}
                <span className="absolute bottom-4 left-4 bg-neon-green text-black font-semibold font-mono text-[10px] sm:text-xs uppercase px-3 py-1.5 rounded-md tracking-wider">
                  {trainer.experience}
                </span>
                
                {/* Quick overlay socials icons */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.a
                    whileHover={{ scale: 1.15, backgroundColor: "#ccff00", color: "#000" }}
                    href={trainer.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full bg-black/70 text-white backdrop-blur-xs transition-colors"
                  >
                    <Instagram size={14} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.15, backgroundColor: "#ccff00", color: "#000" }}
                    href={trainer.socials.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full bg-black/70 text-white backdrop-blur-xs transition-colors"
                  >
                    <Twitter size={14} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.15, backgroundColor: "#ccff00", color: "#000" }}
                    href={trainer.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full bg-black/70 text-white backdrop-blur-xs transition-colors"
                  >
                    <Linkedin size={14} />
                  </motion.a>
                </div>
              </div>

              {/* Bio Details Box */}
              <div className="p-6 text-left flex-grow flex flex-col justification-split">
                <div>
                  <span className="text-neon-green text-xs font-mono font-bold tracking-wider uppercase mb-1.5 block">
                    {trainer.specialization}
                  </span>
                  <h3 className={`font-display font-extrabold text-2xl uppercase tracking-tight mb-3 ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}>
                    {trainer.name}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-6 ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {trainer.bio}
                  </p>
                </div>

                {/* Mobile Fallback Social icons */}
                <div className="flex space-x-3 pt-4 border-t border-white/5 md:hidden">
                  <a href={trainer.socials.instagram} className="text-gray-400 hover:text-neon-green transition-colors">
                    <Instagram size={16} />
                  </a>
                  <a href={trainer.socials.twitter} className="text-gray-400 hover:text-neon-green transition-colors">
                    <Twitter size={16} />
                  </a>
                  <a href={trainer.socials.linkedin} className="text-gray-400 hover:text-neon-green transition-colors">
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


        {/* ================= TESTIMONIALS SECTION ================= */}
        <div className="text-center mb-16 animate-reveal">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-green font-display font-bold uppercase tracking-widest text-xs sm:text-sm mb-3"
          >
            Success Stories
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
            Coached Transformations
          </motion.h2>
          <div className="w-16 h-1 bg-neon-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-2xl relative transition-all duration-300 text-left flex flex-col justify-between ${
                isDarkMode 
                  ? "glass-card border-white/5 bg-gradient-to-b from-white/5 to-transparent" 
                  : "glass-card-light border-black/5 bg-gradient-to-b from-black/[0.02] to-transparent shadow-xs"
              }`}
            >
              {/* Quote Mark Decoration */}
              <div className="absolute right-6 top-6 text-neon-green/10">
                <Quote size={40} className="stroke-[3]" />
              </div>

              {/* Star ticks */}
              <div className="flex space-x-1 text-neon-green mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-neon-green" />
                ))}
              </div>

              {/* Speech */}
              <p className={`text-sm italic leading-relaxed mb-8 relative z-10 ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}>
                "{test.comment}"
              </p>

              {/* Profile card row */}
              <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-12 h-12 object-cover rounded-full border border-neon-green/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className={`font-display font-bold text-base ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}>
                    {test.name}
                  </h4>
                  <div className="flex items-center space-x-1.5 mt-0.5 text-xs text-gray-400">
                    <span>{test.role}</span>
                    <span>•</span>
                    <span className="text-neon-green font-mono font-medium">{test.transformPeriod}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
