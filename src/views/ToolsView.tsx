import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator } from 'lucide-react';

export default function ToolsView() {
  const [calcTab, setCalcTab] = useState<'calories' | 'bmi'>('calories');

  // BMI State
  const [bmiWeight, setBmiWeight] = useState('');
  const [bmiHeight, setBmiHeight] = useState('');
  const [bmiResult, setBmiResult] = useState<number | null>(null);

  // Calorie State
  const [calWeight, setCalWeight] = useState('');
  const [calHeight, setCalHeight] = useState('');
  const [calAge, setCalAge] = useState('');
  const [calGender, setCalGender] = useState('male');
  const [calActivity, setCalActivity] = useState('1.2');
  const [calResult, setCalResult] = useState<number | null>(null);

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(bmiHeight) / 100;
    const w = parseFloat(bmiWeight);
    if (h > 0 && w > 0) {
      setBmiResult(w / (h * h));
    }
  };

  const calculateCalories = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(calWeight);
    const h = parseFloat(calHeight);
    const a = parseFloat(calAge);
    const activity = parseFloat(calActivity);

    if (w > 0 && h > 0 && a > 0) {
      // Mifflin-St Jeor Equation
      let bmr = 10 * w + 6.25 * h - 5 * a;
      if (calGender === 'male') bmr += 5;
      else bmr -= 161;
      
      setCalResult(Math.round(bmr * activity));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
       <div className="text-center mb-16">
        <h1 className="text-5xl font-display font-black uppercase mb-4 text-[#001e38]">Fitness <span className="text-brand-blue">Tools</span></h1>
        <div className="w-24 h-1.5 bg-brand-yellow mx-auto rounded-full mb-8"></div>
        <p className="text-gray-600 max-w-2xl mx-auto tracking-wide">Scientifically backed calculators to assist your transformation. Know your numbers, set your goals.</p>
      </div>

      <div className="max-w-3xl mx-auto glass rounded-3xl shadow-xl border border-gray-200 overflow-hidden bg-white">
         <div className="flex border-b border-gray-200 bg-slate-50 backdrop-blur-md">
           <button 
             onClick={() => setCalcTab('calories')}
             className={`flex-1 py-6 text-sm uppercase tracking-widest font-black transition-colors ${calcTab === 'calories' ? 'bg-brand-blue/5 text-brand-blue border-b-2 border-brand-blue' : 'text-gray-500 hover:text-gray-600'}`}
           >
             Daily Calories
           </button>
           <button 
             onClick={() => setCalcTab('bmi')}
             className={`flex-1 py-6 text-sm uppercase tracking-widest font-black transition-colors ${calcTab === 'bmi' ? 'bg-brand-green/10 text-brand-green border-b-2 border-brand-green' : 'text-gray-500 hover:text-gray-600'}`}
           >
             BMI Calculator
           </button>
         </div>

         <div className="p-8 md:p-12">
           {calcTab === 'calories' ? (
             <form onSubmit={calculateCalories} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Gender</label>
                    <select value={calGender} onChange={e => setCalGender(e.target.value)} className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors">
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Age</label>
                    <input required type="number" placeholder="Years" value={calAge} onChange={e => setCalAge(e.target.value)} className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Weight (kg)</label>
                    <input required type="number" placeholder="kg" value={calWeight} onChange={e => setCalWeight(e.target.value)} className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Height (cm)</label>
                    <input required type="number" placeholder="cm" value={calHeight} onChange={e => setCalHeight(e.target.value)} className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Activity Level</label>
                  <select value={calActivity} onChange={e => setCalActivity(e.target.value)} className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors">
                    <option value="1.2">Sedentary (Little to no exercise)</option>
                    <option value="1.375">Light Activity (1-3 days/week)</option>
                    <option value="1.55">Moderate Activity (3-5 days/week)</option>
                    <option value="1.725">Very Active (6-7 days/week)</option>
                    <option value="1.9">Extra Active (Very intense exercise)</option>
                  </select>
                </div>

                <button type="submit" className="w-full bg-brand-blue hover:bg-[#001e38] text-white font-black py-4 rounded-xl transition-colors flex justify-center items-center gap-2 uppercase tracking-widest">
                  <Calculator className="w-5 h-5"/> Calculate Calories
                </button>

                {calResult && (
                  <div className="mt-8 p-6 bg-brand-blue/5 border border-brand-blue/20 rounded-xl text-center shadow-inner">
                    <h3 className="text-[10px] uppercase tracking-widest font-black text-[#001e38] mb-2">Maintenance Calories</h3>
                    <div className="text-5xl font-display font-black text-[#001e38]">{calResult} <span className="text-xl text-brand-blue font-bold">kcal</span></div>
                    <p className="mt-4 text-[10px] uppercase tracking-widest font-black text-gray-500">Fat Loss: -500 kcal | Muscle Gain: +300 kcal</p>
                  </div>
                )}
             </form>
           ) : (
             <form onSubmit={calculateBMI} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Weight (kg)</label>
                    <input required type="number" placeholder="kg" value={bmiWeight} onChange={e => setBmiWeight(e.target.value)} className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-green focus:border-brand-green outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Height (cm)</label>
                    <input required type="number" placeholder="cm" value={bmiHeight} onChange={e => setBmiHeight(e.target.value)} className="w-full bg-slate-50 border border-gray-200 rounded-lg p-3 text-[#001e38] focus:ring-1 focus:ring-brand-green focus:border-brand-green outline-none transition-colors placeholder:text-gray-400"/>
                  </div>
                </div>

                <button type="submit" className="w-full bg-brand-green hover:bg-green-600 text-white font-black py-4 rounded-xl transition-colors flex justify-center items-center gap-2 uppercase tracking-widest">
                  <Calculator className="w-5 h-5"/> Calculate BMI
                </button>

                {bmiResult && (
                  <div className="mt-8 p-6 bg-brand-green/10 border border-brand-green/30 rounded-xl text-center shadow-inner">
                    <h3 className="text-[10px] uppercase tracking-widest font-black text-brand-green mb-2">Your BMI Is</h3>
                    <div className="text-5xl font-display font-black text-[#001e38]">{bmiResult.toFixed(1)}</div>
                    <p className="mt-4 text-[10px] uppercase tracking-widest font-black text-gray-500">
                      Category:{' '}
                      <span className="text-brand-green">
                      {bmiResult < 18.5 ? "Underweight" : 
                       bmiResult < 25 ? "Normal Weight" : 
                       bmiResult < 30 ? "Overweight" : "Obese"}
                      </span>
                    </p>
                  </div>
                )}
             </form>
           )}
         </div>
      </div>
    </motion.div>
  );
}
