import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Flame, Server, Cpu } from 'lucide-react';

export default function AboutView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pb-24 pt-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h1 className="text-5xl font-display font-black uppercase mb-6 text-[#001e38]">About <span className="text-brand-blue">Us</span></h1>
          <div className="w-24 h-1.5 bg-brand-yellow mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-gray-600 leading-relaxed font-bold">
            Fitnation Studio is a high-performance fitness facility based in the UAE. We integrate precision training, proven nutrition plans, and global transformation tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="bg-[#001e38] border-2 border-brand-yellow text-white p-12 rounded-3xl relative overflow-hidden shadow-xl group">
             <div className="absolute inset-0">
               <img src="https://images.unsplash.com/photo-1574680178050-55c6ce04f8e3?auto=format&fit=crop&q=80&w=800" alt="Mission" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-30" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#001e38] to-[#001e38]/50" />
             </div>
             <div className="absolute top-0 right-0 p-8 opacity-10">
               <Target className="w-48 h-48 text-brand-yellow" />
             </div>
             <div className="relative z-10">
               <div className="bg-brand-yellow text-[#001e38] w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                 <Target className="w-8 h-8" />
               </div>
               <h2 className="text-3xl font-display font-black mb-4 uppercase tracking-widest text-brand-yellow">Our Mission</h2>
               <p className="text-sm text-gray-300 leading-relaxed tracking-wide font-medium">
                 To optimize human performance through perfect training and fueling, ensuring long-term physical transformations.
               </p>
             </div>
          </div>

          <div className="bg-[#00305a] border-2 border-brand-green text-white p-12 rounded-3xl relative overflow-hidden shadow-xl group">
             <div className="absolute inset-0">
               <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" alt="Vision" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-30" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#00305a] to-[#00305a]/50" />
             </div>
             <div className="absolute top-0 right-0 p-8 opacity-10">
               <Eye className="w-48 h-48 text-brand-green" />
             </div>
             <div className="relative z-10">
               <div className="bg-brand-green text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                 <Eye className="w-8 h-8" />
               </div>
               <h2 className="text-3xl font-display font-black mb-4 uppercase tracking-widest text-brand-green">Our Vision</h2>
               <p className="text-sm text-gray-300 leading-relaxed tracking-wide font-medium">
                 To scale as the leading wellness network, powering global health through transparent, verifiable body transformations.
               </p>
             </div>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-black uppercase mb-4 text-[#001e38]">Core <span className="text-brand-green">Values</span></h2>
          <div className="w-24 h-1.5 bg-brand-green mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { tag: 'Discipline', icon: ShieldCheck, color: 'text-brand-yellow' },
            { tag: 'Consistency', icon: Server, color: 'text-brand-green' },
            { tag: 'Performance', icon: Target, color: 'text-brand-blue' },
            { tag: 'Community', icon: Cpu, color: 'text-[#001e38]' },
            { tag: 'Drive', icon: Target, color: 'text-brand-green' },
            { tag: 'Execution', icon: Flame, color: 'text-brand-yellow' }
          ].map((value, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-white border border-gray-200 flex flex-col items-center text-center hover:border-brand-blue transition-colors shadow-sm">
              <value.icon className={`w-8 h-8 ${value.color} mb-4`} />
              <h3 className="text-sm font-black uppercase tracking-widest text-[#001e38]">{value.tag}</h3>
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}
