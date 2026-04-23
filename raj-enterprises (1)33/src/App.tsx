import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import BrandLogo from './components/BrandLogo';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import { PRODUCTS, Product, CartItem } from './data';
import { SearchX, Package, Mail, MapPin, Phone, Instagram, Facebook, Twitter, Linkedin, ChevronRight, Plus } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true); // Open cart when adding item
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartCount = useMemo(() => cartItems.reduce((acc, item) => acc + item.quantity, 0), [cartItems]);
  const cartTotal = useMemo(() => cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0), [cartItems]);

  const handleCheckoutComplete = () => {
    setCartItems([]);
    setIsCheckoutOpen(false);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery}
        onCartClick={() => setIsCartOpen(true)} 
        onMenuClick={() => setIsSidebarOpen(true)}
        user={user}
        cartCount={cartCount}
      />
      
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSuccess={handleCheckoutComplete}
        items={cartItems}
        total={cartTotal}
      />

      <Hero />

      <main id="catalog" className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          <Sidebar 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <div className="flex-1">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight italic">
                  {selectedCategory || 'Clinical Inventory'}
                </h2>
                <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mt-1">
                  Found {filteredProducts.length} verified products
                </p>
              </div>
              
              <div className="hidden sm:flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
                <button className="px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest bg-white shadow-sm text-brand-blue transition-all">Grid</button>
                <button className="px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-all">List</button>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => (
                    <motion.div
                      layout
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ProductCard product={product} onAddToCart={() => addToCart(product)} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 border border-gray-100">
                  <SearchX className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 max-w-xs text-sm">
                  We couldn't find any products matching "{searchQuery}". Try adjusting your filters or search terms.
                </p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}
                  className="mt-6 text-brand-blue font-black uppercase tracking-widest text-xs hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-brand-blue text-white pt-20 pb-10 px-4 md:px-8 border-t border-white/5 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-orange via-orange-300 to-brand-orange opacity-50" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-4 mb-6 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="relative w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-md border border-gray-100 group-hover:scale-105 transition-all overflow-hidden italic">
                  <BrandLogo className="w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white tracking-tighter leading-none italic uppercase">Raj Enterprises</h2>
                  <p className="text-[10px] uppercase tracking-widest text-orange-400 font-bold leading-none mt-1">Medical Marketplace</p>
                </div>
              </div>
              <p className="text-blue-100/60 text-[11px] font-medium leading-relaxed mb-6 uppercase tracking-tight">
                India's emerging portal for high-quality medical supplies, surgical clothing, and hospital setup accessories.
              </p>
              <div className="flex gap-4">
                {[Twitter, Instagram, Facebook, Linkedin].map((Icon, i) => (
                  <button key={i} className="p-2.5 bg-white/10 rounded-xl hover:bg-brand-orange transition-all text-white border border-white/5">
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black mb-8 uppercase tracking-[0.2em] text-orange-400 italic">Quick Access</h3>
              <ul className="space-y-4 text-[10px] text-blue-100/70 font-bold uppercase tracking-widest">
                <li><a href="#" className="hover:text-orange-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3"/> Medical Apparels</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3"/> Protective Gear</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3"/> Hospital Furniture</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3"/> Bulk Procurement</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3"/> Contact Sales</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-black mb-8 uppercase tracking-[0.2em] text-orange-400 italic">Contact Center</h3>
              <ul className="space-y-6">
                <li className="flex gap-4 items-start text-[10px] text-blue-100/70 font-bold uppercase tracking-widest">
                  <MapPin className="w-5 h-5 text-orange-400 shrink-0" />
                  <span className="leading-relaxed">Kolkata Regional Center, <br /> Salt Lake Sector V, India 700091</span>
                </li>
                <li className="flex gap-4 items-center text-[10px] text-blue-100/70 font-bold uppercase tracking-widest">
                  <Phone className="w-5 h-5 text-orange-400 shrink-0" />
                  <span>+91 1800 233 4555</span>
                </li>
                <li className="flex gap-4 items-center text-[10px] text-blue-100/70 font-bold uppercase tracking-widest">
                  <Mail className="w-5 h-5 text-orange-400 shrink-0" />
                  <span>support@rajenterprises.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-black mb-8 uppercase tracking-[0.2em] text-orange-400 italic">Verified Badge</h3>
              <p className="text-[10px] text-blue-100/60 font-bold uppercase tracking-widest mb-6">ISO 9001:2015 Medical Grade Verified Marketplace.</p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="EXPERT EMAIL" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-orange-400 transition-all placeholder:text-white/20"
                />
                <button className="w-full bg-brand-orange hover:bg-orange-600 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 shadow-lg shadow-orange-500/20">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-blue-100/30 text-[9px] font-black uppercase tracking-[0.2em]">
            <p>&copy; 2026 RAJ ENTERPRISES MEDICAL INDIA. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

