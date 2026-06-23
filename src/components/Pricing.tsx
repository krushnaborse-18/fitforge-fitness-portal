import { useState } from "react";
import { motion } from "motion/react";
import { PRICING_DATA } from "../data";
import { Check, ShieldAlert, Sparkles, Zap } from "lucide-react";

interface PricingProps {
  isDarkMode: boolean;
  onOpenJoinModal: (selectedPlan?: string) => void;
}

export default function Pricing({ isDarkMode, onOpenJoinModal }: PricingProps) {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute right-0 top-1/3 w-[350px] h-[350px] bg-neon-green/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/3 w-[450px] h-[450px] bg-neon-green/4 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headers */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon-green font-display font-bold uppercase tracking-widest text-xs sm:text-sm mb-3"
          >
            Invest In Yourself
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
            Flexible Pricing Model Tiers
          </motion.h2>
          <div className="w-16 h-1 bg-neon-green mx-auto mt-4 rounded-full" />
        </div>

        {/* Dynamic Billing Cycle Switcher Toggle */}
        <div className="flex items-center justify-center space-x-4 mb-16">
          <span className={`text-sm font-semibold tracking-wide ${
            !isYearly 
              ? "text-neon-green" 
              : isDarkMode ? "text-gray-400" : "text-gray-600"
          }`}>
            Monthly
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`w-14 h-7 rounded-full p-1 transition-colors duration-300 relative focus:outline-hidden cursor-pointer ${
              isYearly ? "bg-neon-green" : "bg-gray-800"
            }`}
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="w-5 h-5 bg-black rounded-full shadow-md"
              style={{ float: isYearly ? "right" : "left" }}
            />
          </button>
          <div className="flex items-center space-x-1.5">
            <span className={`text-sm font-semibold tracking-wide ${
              isYearly 
                ? "text-neon-green" 
                : isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}>
              Yearly
            </span>
            <span className="bg-neon-green/20 text-neon-green text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-neon-green/30">
              Save 20%
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_DATA.map((plan, index) => {
            const activePrice = isYearly ? plan.priceYearly : plan.priceMonthly;
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className={`rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between relative ${
                  plan.isPopular
                    ? isDarkMode
                      ? "bg-dark-gray/95 border-2 border-neon-green shadow-[0_0_35px_rgba(204,255,0,0.2)]"
                      : "bg-white border-2 border-neon-green shadow-[0_10px_40px_rgba(204,255,0,0.15)]"
                    : isDarkMode
                    ? "glass-card hover:border-white/20"
                    : "glass-card-light hover:shadow-lg border-black/10"
                }`}
              >
                
                {/* Popularity Visual Badge */}
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-neon-green text-black font-display font-extrabold text-[10px] sm:text-xs uppercase px-4 py-1.5 rounded-full tracking-wider flex items-center space-x-1 shadow-md">
                    <Zap size={12} className="fill-black" />
                    <span>Highly Recommended Plan</span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-left">
                  <h3 className={`font-display font-black text-2xl uppercase tracking-wider mb-2 ${
                    plan.isPopular ? "text-neon-green" : isDarkMode ? "text-white" : "text-gray-900"
                  }`}>
                    {plan.name}
                  </h3>
                  
                  {/* Dynamic Pricing display */}
                  <div className="flex items-baseline space-x-1.5 my-6">
                    <span className="text-3xl font-display font-medium text-gray-500">$</span>
                    <strong className="text-5xl sm:text-6xl font-display font-black tracking-tight text-white transition-all">
                      <span className={!isDarkMode && !plan.isPopular ? "text-gray-900" : "text-white"}>{activePrice}</span>
                    </strong>
                    <span className="text-sm text-gray-400 font-medium">/ month</span>
                  </div>

                  <p className="text-xs text-gray-400 mb-8 border-b border-white/5 pb-4">
                    {isYearly ? "Billed annually as single cycle" : "Billed monthly, cancel anytime"}
                  </p>

                  {/* Feature lists */}
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-left">
                        <span className={`p-1 rounded-full mt-0.5 flex-shrink-0 ${
                          plan.isPopular 
                            ? "bg-neon-green/20 text-neon-green" 
                            : isDarkMode ? "bg-white/5 text-gray-400" : "bg-black/5 text-gray-500"
                        }`}>
                          <Check size={12} className="stroke-[3]" />
                        </span>
                        <span className={`text-sm ${
                          isDarkMode ? "text-gray-300" : "text-gray-600"
                        }`}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Submit Action button */}
                <div className="pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenJoinModal(plan.name)}
                    className={`w-full py-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      plan.isPopular
                        ? "bg-neon-green text-black hover:bg-white hover:text-black shadow-[0_5px_20px_rgba(204,255,0,0.35)]"
                        : isDarkMode
                        ? "bg-white/5 hover:bg-white/10 border border-white/10 text-white"
                        : "bg-gray-900 hover:bg-black text-white"
                    }`}
                  >
                    {plan.ctaText}
                  </motion.button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Security / cancellation pledge */}
        <div className="mt-16 text-center max-w-xl mx-auto">
          <p className="text-xs text-gray-400 flex items-center justify-center space-x-2">
            <ShieldAlert size={14} className="text-neon-green" />
            <span>Satisfied with our results or claim a refund inside 14-days. Secure stripe checkout.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
