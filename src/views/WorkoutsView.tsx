import { useState } from 'react';
import { motion } from 'motion/react';
import { workouts } from '../data';
import { PlayCircle } from 'lucide-react';

export default function WorkoutsView() {
  const [activeGender, setActiveGender] = useState<'All' | 'Men' | 'Women'>('All');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLevel, setActiveLevel] = useState<string>('All');

  const categories = ['All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Cardio'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredWorkouts = workouts.filter(w => {
    const matchGender = activeGender === 'All' || w.targetGender === activeGender || w.targetGender === 'Unisex';
    const matchCategory = activeCategory === 'All' || w.category === activeCategory;
    const matchLevel = activeLevel === 'All' || w.level === activeLevel;
    return matchGender && matchCategory && matchLevel;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="text-center mb-16">
        <h1 className="text-5xl font-display font-black uppercase mb-4 text-[#001e38]">Workout <span className="text-brand-blue">Library</span></h1>
        <div className="w-24 h-1.5 bg-brand-yellow mx-auto rounded-full mb-8"></div>
        <p className="text-gray-600 max-w-2xl mx-auto">Explore our extensive library of exercises. Filter by body part, level, or target gender to find the perfect routine for your transformation.</p>
      </div>

      {/* FILTERS */}
      <div className="flex flex-col mb-12 gap-6 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Gender Filter */}
          <div className="flex bg-slate-50 p-1 rounded-lg border border-gray-200 shadow-sm w-full md:w-auto overflow-x-auto shrink-0">
            {['All', 'Men', 'Women'].map(gender => (
              <button
                key={gender}
                onClick={() => setActiveGender(gender as any)}
                className={`flex-1 md:flex-none px-6 py-2 rounded-md font-bold text-xs uppercase tracking-wider transition-colors ${
                  activeGender === gender 
                  ? 'bg-brand-blue text-white shadow-md' 
                  : 'text-gray-500 hover:text-brand-blue'
                }`}
              >
                {gender}
              </button>
            ))}
          </div>

          {/* Level Filter */}
          <div className="flex bg-slate-50 p-1 rounded-lg border border-gray-200 shadow-sm w-full md:w-auto overflow-x-auto shrink-0">
            {levels.map(level => (
              <button
                key={level}
                onClick={() => setActiveLevel(level)}
                className={`flex-1 md:flex-none px-4 py-2 rounded-md font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-colors whitespace-nowrap ${
                  activeLevel === level 
                  ? 'bg-brand-yellow text-[#001e38] shadow-md' 
                  : 'text-gray-500 hover:text-brand-yellow'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 pt-4 border-t border-gray-100">
          {categories.map(cat => (
             <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border shadow-sm ${
                  activeCategory === cat 
                  ? 'bg-slate-50 border-brand-blue text-brand-blue'
                  : 'bg-slate-50 border-transparent text-gray-500 hover:text-brand-blue hover:border-gray-200'
                }`}
             >
                {cat}
             </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredWorkouts.map((workout) => (
          <motion.div 
            key={workout.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col sm:flex-row glass rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:border-brand-blue/30 transition-colors"
          >
            <div className="w-full sm:w-2/5 h-64 sm:h-auto relative">
              <img src={workout.imageUrl} alt={workout.title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                <PlayCircle className="w-16 h-16 text-white/90" />
              </div>
            </div>
            
            <div className="w-full sm:w-3/5 p-6 flex flex-col justify-between bg-white">
               <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/10 px-3 py-1 rounded-full">
                      {workout.category} • {workout.level}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#001e38] mb-2">{workout.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{workout.description}</p>
                  
                  <ul className="space-y-2 mb-4">
                    {workout.instructions.map((inst, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-brand-blue font-bold shrink-0">{i + 1}.</span>
                        <span>{inst}</span>
                      </li>
                    ))}
                  </ul>
               </div>
               
               <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-sm font-medium text-gray-500">
                  <span>Target: {workout.targetGender}</span>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredWorkouts.length === 0 && (
        <div className="text-center py-24 text-gray-500">
          No workouts found for these filters.
        </div>
      )}

    </motion.div>
  );
}
