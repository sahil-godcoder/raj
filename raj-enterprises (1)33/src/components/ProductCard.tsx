import { motion } from 'motion/react';
import { Star, Shield, Truck, Clock, ShoppingCart } from 'lucide-react';
import { Product } from '../data';

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden group shadow-sm hover:shadow-xl hover:border-brand-blue/30 transition-all h-full flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-gray-50 shrink-0 p-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 rounded-lg"
          referrerPolicy="no-referrer"
        />
        {product.tag && (
          <div className="absolute top-3 left-3">
            <span className="bg-brand-blue text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-md">
              {product.tag}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5">{product.category}</p>
        <h3 className="text-gray-900 font-bold text-sm line-clamp-2 mb-2 group-hover:text-brand-blue transition-colors min-h-[40px] leading-snug">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-3">
          <div className="flex bg-green-50 px-1.5 py-0.5 rounded text-[10px] font-bold text-green-700 items-center gap-0.5">
            <span>{product.rating}</span>
            <Star className="w-2.5 h-2.5 fill-green-700" />
          </div>
          <span className="text-[10px] text-gray-400 font-medium ml-1">{product.reviews} ratings</span>
        </div>

        <div className="mt-auto space-y-3">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-gray-900 font-black text-lg">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="text-gray-400 text-[10px] line-through">₹{(product.price * 1.2).toLocaleString('en-IN')}</span>
              <span className="text-green-600 text-[10px] font-bold">20% off</span>
            </div>
            <p className="text-[9px] text-green-600 font-bold uppercase tracking-tight">Free shipping for bulk orders</p>
          </div>
          
          <button 
            onClick={onAddToCart}
            className="w-full bg-brand-orange hover:bg-orange-600 text-white font-black py-2.5 rounded-lg text-xs transition-all shadow-md shadow-orange-500/10 active:scale-95 flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
