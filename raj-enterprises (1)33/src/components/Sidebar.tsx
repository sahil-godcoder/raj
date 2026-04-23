import { CATEGORIES } from '../data';
import { motion } from 'motion/react';
import { Filter, X, ChevronRight } from 'lucide-react';

interface SidebarProps {
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ selectedCategory, setSelectedCategory, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white transform transition-transform duration-300 overflow-y-auto overflow-x-hidden
        md:sticky md:top-40 md:h-[calc(100vh-10rem)] md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        p-6 border-r border-gray-100 shrink-0 custom-scrollbar
      `}>
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-4">Departments</h3>
            <div className="flex flex-col">
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  onClose();
                }}
                className={`
                  flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold transition-all
                  ${selectedCategory === null 
                    ? 'bg-brand-blue text-white shadow-lg shadow-blue-600/20' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-brand-blue'}
                `}
              >
                <span>All Products</span>
                {selectedCategory === null && <ChevronRight className="w-3.5 h-3.5" />}
              </button>
              
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    onClose();
                  }}
                  className={`
                    flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold transition-all
                    ${selectedCategory === cat 
                      ? 'bg-brand-blue text-white shadow-lg shadow-blue-600/20' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-brand-blue'}
                  `}
                >
                  <span className="truncate">{cat}</span>
                  {selectedCategory === cat && <ChevronRight className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Promotions Card */}
        <div className="mt-12 bg-gray-900 rounded-2xl p-5 relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-white font-black italic text-sm mb-2 uppercase italic leading-tight">Corporate <br/> Pricing</h3>
            <p className="text-gray-400 text-[10px] font-bold leading-relaxed mb-4 uppercase tracking-tighter">
              Registered hospitals get <br/> tax-exempt status and <br/> exclusive credit terms.
            </p>
            <button className="w-full bg-brand-orange text-white font-black py-2 rounded-lg text-[10px] hover:bg-orange-600 transition-colors uppercase tracking-widest">
              Apply Now
            </button>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        </div>
      </aside>
    </>
  );
}
