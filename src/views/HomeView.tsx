import { motion } from 'motion/react';
import { ArrowRight, Globe, Activity, Users, Flame, Brain, Dumbbell, ChevronRight, CheckCircle2, PlayCircle, Calculator } from 'lucide-react';
import { ViewState } from '../types';
import { transformations, workouts, pricingPlans } from '../data';
import { useState } from 'react';

interface HomeViewProps {
  setView: (view: ViewState) => void;
}

export default function HomeView({ setView }: HomeViewProps) {
  const [calWeight, setCalWeight] = useState('');
  const [calHeight, setCalHeight] = useState('');
  const [calAge, setCalAge] = useState('');
  const [calGender, setCalGender] = useState('male');
  const [calActivity, setCalActivity] = useState('1.2');
  const [calResult, setCalResult] = useState<number | null>(null);

  const calculateCalories = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(calWeight);
    const h = parseFloat(calHeight);
    const a = parseFloat(calAge);
    const activity = parseFloat(calActivity);

    if (w > 0 && h > 0 && a > 0) {
      let bmr = 10 * w + 6.25 * h - 5 * a;
      if (calGender === 'male') bmr += 5;
      else bmr -= 161;
      setCalResult(Math.round(bmr * activity));
    }
  };

  return (
    <div className="w-full flex-col">
      {/* HERO SECTION */}
      <section className="relative w-full h-[800px] bg-brand-blue-dark overflow-hidden flex flex-col justify-center">
        {/* Tech Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-green/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand-yellow/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-yellow/30 bg-brand-yellow/5 mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse"></span>
              <span className="text-xs font-bold text-brand-yellow tracking-widest uppercase">Elite Fitness Studio</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display font-black text-white uppercase italic leading-[0.9] mb-6">
              Train.<br />Fuel.<br />
              <span className="text-brand-yellow">Transform.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 font-bold max-w-2xl leading-relaxed">
              Push your limits. Our programs combine elite training, precision nutrition, and a world-class community to guarantee results.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setView('workouts')}
                className="bg-brand-yellow hover:bg-yellow-400 text-[#001e38] px-8 py-4 rounded-xl font-bold text-sm tracking-widest uppercase inline-flex items-center gap-2 transition-transform hover:scale-105"
              >
                Start Training <ChevronRight className="w-5 h-5"/>
              </button>
              <button 
                onClick={() => setView('pricing')}
                className="glass hover:bg-white/10 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-colors"
              >
                View Memberships
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GYM HIGHLIGHTS */}
      <section className="py-20 border-b border-brand-blue/10 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div whileHover={{ y: -5 }} className="relative p-8 rounded-2xl flex flex-col hover:border-brand-blue/20 transition-all overflow-hidden group min-h-[300px] justify-end">
              <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" alt="Global Expertise" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001e38] via-[#001e38]/50 to-transparent opacity-90" />
              </div>
              <div className="relative z-10">
                <Globe className="w-8 h-8 text-brand-yellow mb-6" />
                <h3 className="text-xl font-bold uppercase tracking-wider mb-3 text-white">Global Expertise</h3>
                <p className="text-gray-300 text-sm leading-relaxed">Train with internationally certified coaches online or push your limits at our elite facilities worldwide.</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="relative p-8 rounded-2xl flex flex-col hover:border-brand-blue/20 transition-all overflow-hidden group min-h-[300px] justify-end">
              <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800" alt="Advanced Tracking" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001e38] via-[#001e38]/50 to-transparent opacity-90" />
              </div>
              <div className="relative z-10">
                <Activity className="w-8 h-8 text-brand-green mb-6" />
                <h3 className="text-xl font-bold uppercase tracking-wider mb-3 text-white">Advanced Tracking</h3>
                <p className="text-gray-300 text-sm leading-relaxed">Personalized workout and diet plans with calorie tracking and comprehensive body assessment to ensure constant progress.</p>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="relative p-8 rounded-2xl flex flex-col hover:border-brand-blue/20 transition-all overflow-hidden group min-h-[300px] justify-end">
              <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800" alt="Community Driven" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001e38] via-[#001e38]/50 to-transparent opacity-90" />
              </div>
              <div className="relative z-10">
                <Users className="w-8 h-8 text-brand-yellow mb-6" />
                <h3 className="text-xl font-bold uppercase tracking-wider mb-3 text-white">Community Driven</h3>
                <p className="text-gray-300 text-sm leading-relaxed">Engage in transformation challenges, group classes, and a network of members dedicated to self-improvement.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WORKOUT LIBRARY */}
      <section className="py-24 bg-brand-blue-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="text-brand-yellow font-bold uppercase tracking-widest text-xs mb-2 flex items-center gap-2">
                <Dumbbell className="w-4 h-4"/> Programs & Workouts
              </div>
              <h2 className="text-4xl font-display font-black text-white uppercase">Workout <span className="text-brand-yellow">Library</span></h2>
            </div>
            <button onClick={() => setView('workouts')} className="text-sm font-bold text-gray-400 hover:text-white uppercase tracking-widest flex items-center gap-1 transition-colors">
              View All Programs <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workouts.slice(0, 3).map((w, i) => (
              <div key={w.id} className="glass-dark rounded-xl overflow-hidden group cursor-pointer border border-white/10 hover:border-brand-yellow/50 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-[#001e38]/50 z-10 group-hover:bg-[#001e38]/20 transition-colors"/>
                  <img src={w.imageUrl} alt={w.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-duration-700" />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-[10px] font-black uppercase text-[#001e38] bg-brand-yellow px-2 py-1 rounded">
                       {w.level}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                     <PlayCircle className="w-10 h-10 text-white fill-[#001e38]/50" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-brand-green font-bold uppercase tracking-widest">{w.category}</span>
                    <span className="text-xs text-brand-yellow font-bold uppercase tracking-widest">{w.targetGender}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{w.title}</h3>
                  <p className="text-sm text-gray-400 line-clamp-2">{w.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIET & NUTRITION PLANS */}
      <section className="py-24 bg-brand-blue relative overflow-hidden border-t border-white/5">
        <div className="absolute left-0 top-0 w-1/3 h-full bg-gradient-to-r from-brand-yellow/5 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Panel */}
            <div className="relative group overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
               <div className="absolute inset-0">
                 <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800" alt="Nutrition Plan" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                 <div className="absolute inset-0 bg-[#001e38]/80 backdrop-blur-sm" />
               </div>
               
               <div className="p-8 relative z-10">
                  <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                     <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">Daily Macros</h3>
                     <span className="px-2 py-1 bg-brand-yellow/20 text-brand-yellow text-[10px] uppercase font-black rounded">Optimum</span>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-xs font-bold text-gray-300 uppercase tracking-widest mb-2">
                        <span>Protein</span>
                        <span className="text-white">180g</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-brand-yellow h-full" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-gray-300 uppercase tracking-widest mb-2">
                        <span>Carbohydrates</span>
                        <span className="text-white">250g</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-gray-400 h-full" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-gray-300 uppercase tracking-widest mb-2">
                        <span>Fats</span>
                        <span className="text-white">65g</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-brand-green h-full" style={{ width: '40%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                     <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest block mb-1">Supplements</span>
                        <span className="text-sm font-bold text-white">Whey Isolate, Creatine</span>
                     </div>
                     <div className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest block mb-1">Hydration</span>
                        <span className="text-sm font-bold text-brand-yellow">3.5L / 4.0L</span>
                     </div>
                  </div>
               </div>
               
               {/* Background decos */}
               <div className="absolute -inset-4 border border-brand-yellow/20 rounded-3xl -z-10 blur-sm transform rotate-3"></div>
            </div>

            {/* Text Content */}
            <div>
              <div className="text-brand-yellow font-bold uppercase tracking-widest text-xs mb-2 flex items-center gap-2">
                <Brain className="w-4 h-4"/> Food & Diet Plans
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-white uppercase mb-6 leading-tight">
                Nutrition <br/><span className="text-brand-yellow">Plans.</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed font-medium">
                Fuel your body to perfection. Access precise dietary plans based on your body type. Explore our database of highly effective meal plans for muscle building, fat loss, and maintaining athletic performance.
              </p>

              <ul className="space-y-4 mb-10">
                {['Hypertrophy Diet Matrix', 'Fat Loss Protocol', 'Vegetarian Power Index', 'Ultimate Supplement Guide'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300 font-bold uppercase tracking-widest">
                    <CheckCircle2 className="w-5 h-5 text-brand-yellow" /> {item}
                  </li>
                ))}
              </ul>

              <button className="bg-white text-[#001e38] px-8 py-3 rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-gray-200 transition-colors">
                View Diet Plans
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FITNESS TOOLS DIAGNOSTIC DASHBOARD */}
      <section className="py-24 bg-slate-50 border-t border-brand-blue/10 relative">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-brand-yellow/10 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-16 max-w-2xl mx-auto">
             <div className="text-brand-blue font-bold uppercase tracking-widest text-xs mb-2 flex justify-center items-center gap-2">
                <Calculator className="w-4 h-4"/> Fitness Tools
              </div>
              <h2 className="text-4xl font-display font-black text-[#001e38] uppercase mb-4">Calculators <span className="text-brand-blue">Tools</span></h2>
              <p className="text-gray-600 font-medium">Calculate your calories, macros, and BMI directly from the interface. Input your metrics to establish your fitness baseline.</p>
           </div>

           <div className="max-w-3xl mx-auto glass p-8 md:p-12 rounded-3xl border border-brand-blue/10 shadow-lg">
             <form onSubmit={calculateCalories} className="space-y-6">
                <div className="flex justify-between items-center mb-8 border-b border-brand-blue/10 pb-4">
                  <h3 className="text-xl font-display font-bold text-[#001e38] uppercase tracking-wider">TDEE Calculator</h3>
                  <span className="w-2 h-2 bg-brand-yellow rounded-full animate-pulse"></span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2">Gender</label>
                    <select value={calGender} onChange={e => setCalGender(e.target.value)} className="w-full bg-white border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors">
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2">Age</label>
                    <input required type="number" placeholder="Years" value={calAge} onChange={e => setCalAge(e.target.value)} className="w-full bg-white border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2">Weight (kg)</label>
                    <input required type="number" placeholder="kg" value={calWeight} onChange={e => setCalWeight(e.target.value)} className="w-full bg-white border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2">Height (cm)</label>
                    <input required type="number" placeholder="cm" value={calHeight} onChange={e => setCalHeight(e.target.value)} className="w-full bg-white border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2">Activity Level</label>
                  <select value={calActivity} onChange={e => setCalActivity(e.target.value)} className="w-full bg-white border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors">
                    <option value="1.2">Sedentary (Little to no exercise)</option>
                    <option value="1.375">Light Activity (1-3 days/week)</option>
                    <option value="1.55">Moderate Activity (3-5 days/week)</option>
                    <option value="1.725">Very Active (6-7 days/week)</option>
                    <option value="1.9">Extra Active (Very intense exercise)</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-brand-blue hover:bg-[#001e38] text-white font-black uppercase tracking-widest py-4 rounded-xl transition-colors flex justify-center items-center gap-2">
                    Calculate Calories
                  </button>
                </div>

                {calResult && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-6 bg-brand-yellow/10 border border-brand-yellow/30 rounded-xl flex justify-between items-center">
                    <div>
                      <h3 className="text-[10px] font-black uppercase text-[#001e38] tracking-widest mb-1">Baseline Result</h3>
                      <p className="text-gray-600 text-sm">Daily caloric maintenance for biological equilibrium.</p>
                    </div>
                    <div className="text-right">
                       <span className="text-4xl font-display font-black text-[#001e38]">{calResult}</span>
                       <span className="text-brand-blue font-bold text-xs ml-1 uppercase">Kcal</span>
                    </div>
                  </motion.div>
                )}
             </form>
           </div>
        </div>
      </section>

      {/* TRANSFORMATIONS & PROOF */}
      <section className="py-24 bg-brand-blue-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-black mb-2 uppercase text-white">Client <span className="text-brand-yellow">Transformations</span></h2>
              <p className="text-gray-300 text-sm tracking-widest uppercase font-bold">Real Results. Proven Methods.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {transformations.map((t) => (
              <motion.div key={t.id} whileHover={{ y: -5 }} className="glass-dark rounded-2xl overflow-hidden flex flex-col sm:flex-row border border-white/5 shadow-xl">
                <img src={t.imageUrl} alt={t.name} className="w-full sm:w-1/2 h-64 object-cover filter grayscale hover:grayscale-0 transition-all duration-500" />
                <div className="p-8 flex flex-col justify-center w-full sm:w-1/2">
                  <div className="flex gap-1 text-brand-yellow mb-4">
                    {[1,2,3,4,5].map(star => <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>)}
                  </div>
                  <blockquote className="text-sm text-gray-300 mb-6 font-medium italic">"{t.story}"</blockquote>
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-1 bg-brand-yellow"></span>
                    <span className="font-black text-white text-xs uppercase tracking-widest">{t.name}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section className="py-24 bg-slate-50 border-t border-brand-blue/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 glass p-8 md:p-12 rounded-3xl border border-gray-200 shadow-xl bg-white">
            <div className="w-full md:w-2/5 shrink-0">
               <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                 {/* Replace this placeholder with your exact cropped image URL */}
                 <img 
                   src="/founder.jpg" 
                   alt="Founder Anant Mishra" 
                   className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#001e38] to-transparent opacity-60"></div>
                 <div className="absolute bottom-4 left-6 z-10">
                   <div className="w-12 h-1 bg-brand-yellow mb-2"></div>
                   <h3 className="text-2xl font-black text-white uppercase tracking-wider font-display">Founder</h3>
                 </div>
               </div>
            </div>
            
            <div className="w-full md:w-3/5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-blue/20 bg-brand-blue/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse"></span>
                <span className="text-[10px] font-bold text-brand-blue tracking-widest uppercase">Expertise & Vision</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-[#001e38] uppercase mb-4 leading-tight">
                Anant Mishra <br/>
                <span className="text-xl md:text-2xl text-brand-blue font-bold">(Trainer & Dietitian)</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed font-medium">
                "No excuses. Just results. My mission is to provide you with the most optimal, science-backed training and nutrition plans customized for your goals. With 24/7 support and guidance, we track your progress and ensure you stay consistent. Fitness is not a destination, it's a lifestyle."
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="text-xs font-black uppercase text-brand-blue tracking-widest mb-1">Weekly + Monthly</h4>
                  <p className="text-sm text-gray-600 font-bold">Diet Plans</p>
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase text-brand-blue tracking-widest mb-1">Customized</h4>
                  <p className="text-sm text-gray-600 font-bold">Workout Plans</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
