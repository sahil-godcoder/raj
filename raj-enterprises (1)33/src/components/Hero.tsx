import { ChevronRight, ArrowRight, ShieldCheck, BadgeCheck, Stethoscope, Truck, CreditCard, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="bg-gray-50 pt-8 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Feature Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Truck className="w-5 h-5" />, title: 'FAST DELIVERY', desc: 'Across 20,000+ Pin codes' },
            { icon: <CreditCard className="w-5 h-5" />, title: 'SECURE PAYMENT', desc: '100% Payment Protection' },
            { icon: <Shield className="w-5 h-5" />, title: 'GENUINE PRODUCTS', desc: 'Direct from Manufacturers' },
            { icon: <ShieldCheck className="w-5 h-5" />, title: 'EXPERT SUPPORT', desc: '24/7 Clinical Assistance' },
          ].map((feature, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 flex items-center gap-4 group hover:border-brand-blue transition-all cursor-default shadow-sm hover:shadow-md transition-all">
              <div className="w-10 h-10 bg-brand-blue/5 text-brand-blue rounded-full flex items-center justify-center shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-[10px] font-black text-gray-900 uppercase tracking-widest leading-none mb-1">{feature.title}</h4>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tight">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Banner */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-brand-blue group min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1519494140681-8917d2600218?auto=format&fit=crop&q=100&w=1200" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-[2s]" 
              alt="Medical Facility"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/80 to-transparent" />
            
            <div className="relative h-full flex flex-col justify-center p-8 md:p-12 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block bg-orange-500 text-white text-[10px] font-black tracking-widest px-3 py-1 rounded-full mb-4">
                  ANNUAL MEDICAL EXPO 2026
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4 italic tracking-tighter">
                  RAJ <br/> ENTERPRISES
                </h2>
                <p className="text-blue-100/80 text-lg mb-8 font-medium">
                  Get up to 40% off on all surgical and diagnostic equipment. <br className="hidden md:block"/> Exclusive deals for hospitals and clinics.
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-white text-brand-blue hover:bg-orange-500 hover:text-white px-8 py-3.5 rounded-xl font-black transition-all shadow-xl active:scale-95 text-sm uppercase tracking-wider"
                  >
                    Shop Now
                  </button>
                  <button 
                    onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                    className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-3.5 rounded-xl font-black transition-all active:scale-95 text-sm uppercase tracking-wider backdrop-blur-sm"
                  >
                    View Catalog
                  </button>
                </div>
              </motion.div>
            </div>
            
            {/* Branding Logo Overlay */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 w-48 h-48 lg:w-72 lg:h-72 opacity-90 hidden md:block z-20 pointer-events-none">
              <img 
                src="input_file_0.png" 
                alt="Raj Enterprises Official Logo" 
                className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] brightness-110 group-hover:scale-110 transition-transform duration-[1.5s]" 
              />
            </div>
          </div>

          {/* Side Banners */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between overflow-hidden relative group">
              <div className="relative z-10">
                <h3 className="text-brand-blue font-black italic text-lg leading-tight uppercase">Bulk Procurement <br/> Made Easy</h3>
                <p className="text-gray-500 text-xs mt-2 font-bold uppercase tracking-tight">Customized quotes within 24h</p>
              </div>
              <button className="relative z-10 w-fit text-brand-orange font-black text-xs flex items-center gap-1 group-hover:underline mt-4">
                REQUEST QUOTE <ArrowRight className="w-3 h-3" />
              </button>
              <div className="absolute right-[-20px] bottom-[-20px] opacity-10 group-hover:scale-110 transition-transform">
                <Stethoscope className="w-32 h-32 text-brand-blue" />
              </div>
            </div>
            
            <div className="flex-1 bg-orange-50 rounded-2xl p-6 border border-orange-100 shadow-sm flex flex-col justify-between overflow-hidden relative group">
              <div className="relative z-10">
                <h3 className="text-orange-900 font-black italic text-lg leading-tight uppercase">Global Safety <br/> Standards</h3>
                <p className="text-orange-700/70 text-xs mt-2 font-bold uppercase tracking-tight">ISO & CE Certified Products</p>
              </div>
              <button className="relative z-10 w-fit text-orange-900 font-black text-xs flex items-center gap-1 group-hover:underline mt-4">
                LEARN MORE <ArrowRight className="w-3 h-3" />
              </button>
              <div className="absolute right-[-20px] bottom-[-20px] opacity-10 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-32 h-32 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
