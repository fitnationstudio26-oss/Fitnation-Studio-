import { motion } from 'motion/react';
import { pricingPlans } from '../data';
import { CheckCircle2 } from 'lucide-react';

export default function PricingView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24"
    >
      <div className="text-center mb-20 max-w-3xl mx-auto">
        <h1 className="text-5xl font-display font-black uppercase mb-4 text-[#001e38]">Membership <span className="text-brand-blue">Access</span></h1>
        <div className="w-24 h-1.5 bg-brand-yellow mx-auto rounded-full mb-8"></div>
        <p className="text-xl text-[#001e38] leading-relaxed font-bold">
          Select your tier. Gain access to elite training, precise nutrition, and a world-class facility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {pricingPlans.map((plan) => (
          <div 
            key={plan.id}
            className={`rounded-2xl p-8 relative flex flex-col h-full transition-all duration-300 hover:scale-[1.02] ${
              plan.id === 'elite'
                ? 'bg-[#001e38] border-2 border-brand-green'
                : plan.highlight 
                  ? 'bg-[#00305a] border-2 border-brand-yellow md:-translate-y-4 md:hover:-translate-y-6 shadow-xl' 
                  : 'glass-dark border border-white/10 shadow-sm'
            }`}
          >
            {plan.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-yellow text-[#001e38] font-black px-6 py-1.5 rounded-full text-[10px] uppercase tracking-widest shadow-md">
                Most Popular
              </div>
            )}
            
            <div className="mb-8 text-center pt-4 border-b border-white/10 pb-6">
              <h3 className={`text-xl font-black uppercase tracking-widest mb-2 ${plan.id === 'elite' ? 'text-brand-green' : plan.highlight ? 'text-brand-yellow' : 'text-gray-300'}`}>
                {plan.name}
              </h3>
              <div className="flex justify-center items-baseline gap-1">
                <span className="text-4xl font-display font-black text-white">${plan.price}</span>
                <span className="text-sm font-bold opacity-60 text-gray-400 uppercase tracking-widest">/ month</span>
              </div>
            </div>

            <div className="flex-grow">
              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.id === 'elite' ? 'text-brand-green' : plan.highlight ? 'text-brand-yellow' : 'text-gray-500'}`} />
                    <span className="text-sm font-medium tracking-wide">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button 
              className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-colors mt-auto ${
                plan.id === 'elite'
                  ? 'bg-brand-green text-white hover:bg-green-600'
                  : plan.highlight 
                    ? 'bg-brand-yellow text-[#001e38] hover:bg-yellow-400'
                    : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
