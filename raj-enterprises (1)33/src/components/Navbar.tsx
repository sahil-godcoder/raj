import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, LogOut, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { User as FirebaseUser } from 'firebase/auth';
import { signInWithGoogle, handleSignOut } from '../lib/firebase';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onCartClick: () => void;
  onMenuClick: () => void;
  user: FirebaseUser | null;
  cartCount: number;
}

export default function Navbar({ searchQuery, setSearchQuery, onCartClick, onMenuClick, user, cartCount }: NavbarProps) {
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoggingIn(false);
    }
  };
  return (
    <header className="sticky top-0 z-50 w-full transition-all">
      {/* Top Bar */}
      <div className="bg-brand-blue text-white py-2 px-4 md:px-8 text-[11px] font-medium hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-end items-center">
          <div className="flex items-center gap-6">
            <span className="hover:text-orange-300 cursor-pointer transition-colors">Track Order</span>
            <span className="hover:text-orange-300 cursor-pointer transition-colors">Support</span>
            <span className="hover:text-orange-300 cursor-pointer transition-colors">Bulk Quote</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-white border-b border-gray-100 shadow-sm px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 md:gap-12">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 shrink-0 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-md border border-gray-100 group-hover:border-brand-blue transition-all overflow-hidden group-hover:scale-105">
              <BrandLogo className="w-12 h-12" />
            </div>
            <div className="hidden lg:block">
              <h1 className="text-2xl font-black text-brand-blue tracking-tighter leading-none italic uppercase">RAJ</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-orange-500 font-bold leading-none">ENTERPRISES</p>
            </div>
          </div>

          {/* Search Bar */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex-1 relative flex items-center"
          >
            <div className="flex-1 relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-gray-400 group-focus-within:text-brand-blue transition-colors" />
              </div>
              <input
                type="text"
                className="w-full bg-gray-50 border border-gray-200 rounded-l-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:bg-white focus:border-brand-blue transition-all"
                placeholder="Search for surgical tools, PPE, hospital linen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="bg-brand-orange hover:bg-orange-600 text-white px-6 h-[46px] rounded-r-xl font-bold text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-95"
            >
              SEARCH
            </button>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2 lg:gap-6 shrink-0 text-gray-700">
            <button 
              onClick={onCartClick}
              className="relative flex flex-col items-center group transition-colors hover:text-brand-blue"
            >
              <div className="relative">
                <ShoppingCart className="w-6 h-6 mb-0.5" />
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-brand-orange text-[10px] font-black text-white rounded-full flex items-center justify-center border-2 border-white"
                >
                  {cartCount}
                </motion.span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:block">Cart</span>
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-[10px] font-black uppercase tracking-tight text-gray-900 leading-none mb-1">{user.displayName}</span>
                  <button 
                    onClick={handleSignOut}
                    className="text-[9px] font-bold uppercase tracking-widest text-gray-400 hover:text-brand-blue flex items-center gap-1 transition-colors"
                  >
                    <LogOut className="w-2.5 h-2.5" />
                    Sign Out
                  </button>
                </div>
                <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-gray-100 shadow-sm">
                  <img 
                    src={user.photoURL || ''} 
                    alt="Profile" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="hidden md:flex flex-col items-center group transition-colors hover:text-brand-blue disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-6 h-6 mb-0.5 animate-spin" />
                ) : (
                  <User className="w-6 h-6 mb-0.5" />
                )}
                <span className="text-[10px] font-bold uppercase tracking-widest">Login</span>
              </button>
            )}

            <button 
              onClick={onMenuClick}
              className="md:hidden p-2 text-gray-600 bg-gray-50 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
      
    </header>
  );
}
