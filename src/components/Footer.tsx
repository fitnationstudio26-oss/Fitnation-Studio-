import { Dumbbell, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-yellow p-1.5 rounded">
                <Dumbbell className="h-5 w-5 text-brand-blue-dark" />
              </div>
              <span className="font-display font-bold text-xl tracking-tighter uppercase">
                Fitnation <span className="text-brand-yellow">Studio</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Train. Fuel. Transform. We combine training, nutrition, technology, wellness, and community to help you build a healthier lifestyle.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-semibold mb-6 text-brand-yellow">QUICK LINKS</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><button className="hover:text-brand-yellow transition-colors">Client Transformations</button></li>
              <li><button className="hover:text-brand-yellow transition-colors">Workout Library</button></li>
              <li><button className="hover:text-brand-yellow transition-colors">Health Calculators</button></li>
              <li><button className="hover:text-brand-yellow transition-colors">Corporate Wellness</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6 text-brand-yellow">PROGRAMS</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><button className="hover:text-brand-yellow transition-colors">Fat Loss Program</button></li>
              <li><button className="hover:text-brand-yellow transition-colors">Muscle Building</button></li>
              <li><button className="hover:text-brand-yellow transition-colors">Women's Fitness</button></li>
              <li><button className="hover:text-brand-yellow transition-colors">Transformation Challenge</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-6 text-brand-yellow">CONTACT HQ</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-yellow shrink-0" />
                <span>Dubai Design District, Building 4<br />Dubai, UAE</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-brand-yellow shrink-0" />
                <span>+971 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-yellow shrink-0" />
                <span>transform@fitnationstudio.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Fitnation Studio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
