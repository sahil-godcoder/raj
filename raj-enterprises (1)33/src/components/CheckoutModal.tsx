import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Banknote, Smartphone, Globe, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CartItem } from '../data';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  items: CartItem[];
  total: number;
}

type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export default function CheckoutModal({ isOpen, onClose, onSuccess, items, total }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1); // 1: Shipping, 2: Method, 3: Redirecting, 4: Gateway, 5: OTP/Processing, 6: Success
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [otp, setOtp] = useState('');
  
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: ''
  });

  const paymentMethods: { id: PaymentMethod; title: string; icon: React.ReactNode; desc: string }[] = [
    { 
      id: 'upi', 
      title: 'UPI (G-Pay / PhonePe / Paytm)', 
      icon: <Smartphone className="w-5 h-5" />, 
      desc: 'Pay using any UPI app' 
    },
    { 
      id: 'card', 
      title: 'Debit / Credit Card', 
      icon: <CreditCard className="w-5 h-5" />, 
      desc: 'Visa, Mastercard, RuPay & more' 
    },
    { 
      id: 'netbanking', 
      title: 'Net Banking', 
      icon: <Globe className="w-5 h-5" />, 
      desc: 'All major Indian banks supported' 
    },
    { 
      id: 'cod', 
      title: 'Cash on Delivery', 
      icon: <Banknote className="w-5 h-5" />, 
      desc: 'Pay when your medical supplies arrive' 
    },
  ];

  const handleStartPayment = () => {
    if (!selectedMethod) return;
    if (selectedMethod === 'cod') {
      setStep(6); // Success
      return;
    }
    setStep(3); // Show "Redirecting"
    
    setTimeout(() => {
      setStep(4); // Show "External Gateway"
    }, 2000);
  };

  const handleGatewayContinue = () => {
    setStep(5); // Show "OTP / Processing"
    
    // Simulate legal banking verification
    setTimeout(() => {
      setStep(6); // Success
    }, 3500);
  };

  const handleCancelGateway = () => {
    setStep(2); // Go back to payment selection
    setOtp('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            className={`relative bg-white w-full max-w-lg rounded-none md:rounded-3xl shadow-2xl overflow-hidden flex flex-col h-full md:max-h-[90vh] transition-all duration-500`}
          >
            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <>
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div>
                    <h2 className="text-lg font-black text-gray-900 uppercase tracking-widest italic">Shipping Details</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight mt-1">Medical Procurement Hub</p>
                  </div>
                  <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-400 hover:text-gray-900">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name / Institution Name</label>
                      <input 
                        type="text" 
                        value={shippingInfo.fullName}
                        onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 placeholder:text-gray-300 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-brand-blue" 
                        placeholder="e.g. City General Hospital"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Number</label>
                        <input 
                          type="tel" 
                          value={shippingInfo.phone}
                          onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 placeholder:text-gray-300 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-brand-blue" 
                          placeholder="+91"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pin Code</label>
                        <input 
                          type="text" 
                          value={shippingInfo.pincode}
                          onChange={(e) => setShippingInfo({...shippingInfo, pincode: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 placeholder:text-gray-300 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-brand-blue" 
                          placeholder="REQUIRED"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Address</label>
                      <textarea 
                        rows={3}
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 placeholder:text-gray-300 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-brand-blue resize-none" 
                        placeholder="Street details, Landmark, City..."
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-gray-100">
                  <button
                    disabled={!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.pincode || !shippingInfo.address}
                    onClick={() => setStep(2)}
                    className="w-full bg-brand-orange hover:bg-orange-600 disabled:opacity-50 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
                  >
                    CONTINUE TO PAYMENT
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <>
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setStep(1)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400">
                      <ArrowRight className="w-4 h-4 rotate-180" />
                    </button>
                    <div>
                      <h2 className="text-lg font-black text-gray-900 uppercase tracking-widest italic leading-none">Select Payment</h2>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight mt-1">Encrypted Gateway Connection</p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <div className="bg-[#1a1a1a] p-5 rounded-2xl text-white shadow-lg overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/20 blur-3xl rounded-full" />
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Procurement Total</span>
                      <span className="text-2xl font-black italic">₹{total.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-80 italic">
                      <ShieldCheck className="w-4 h-4 text-green-500" /> Professional Grade Encryption
                    </div>
                  </div>

                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                          selectedMethod === method.id 
                            ? 'border-brand-blue bg-blue-50/30' 
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                          selectedMethod === method.id ? 'bg-brand-blue text-white shadow-lg' : 'bg-gray-50 text-gray-400'
                        }`}>
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <p className={`text-[11px] font-black uppercase tracking-widest ${
                            selectedMethod === method.id ? 'text-brand-blue' : 'text-gray-900'
                          }`}>
                            {method.title}
                          </p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight mt-0.5">{method.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 border-t border-gray-100">
                  <button
                    disabled={!selectedMethod}
                    onClick={handleStartPayment}
                    className="w-full bg-brand-orange hover:bg-orange-600 disabled:opacity-50 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
                  >
                    {selectedMethod === 'cod' ? 'CONFIRM ORDER' : 'PAY NOW'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Redirecting */}
            {step === 3 && (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <div className="relative mb-10">
                  <div className="w-24 h-24 border-[6px] border-gray-100 rounded-full animate-spin border-t-brand-blue" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldCheck className="w-10 h-10 text-brand-blue" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-gray-900 italic uppercase mb-2 leading-tight">Handover to Gateway...</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] leading-relaxed max-w-xs">
                  We are securely redirecting to <br/> <span className="text-brand-blue">Raj Enterprises Payments Hub.</span> <br /> Do not refresh this window.
                </p>
              </div>
            )}

            {/* Step 4: External Gateway Interaction */}
            {step === 4 && (
              <div className="flex-1 flex flex-col bg-[#f0f2f5]">
                {/* Gateway Mock UI */}
                <div className="bg-[#121921] p-6 text-white flex justify-between items-center shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-brand-blue rounded-lg flex items-center justify-center font-black shadow-lg">RE</div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest leading-none">Raj Enterprises</div>
                      <div className="text-blue-400 text-[8px] font-black uppercase tracking-tighter opacity-80 mt-1 italic">Authorized Merchant</div>
                    </div>
                  </div>
                  <button onClick={handleCancelGateway} className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-red-500/20 shadow-lg">
                    CANCEL
                  </button>
                </div>

                <div className="flex-1 p-8 overflow-y-auto">
                  <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-8">
                    <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-200">
                      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                         <div className="flex items-center gap-3">
                           {selectedMethod === 'upi' && <Smartphone className="w-6 h-6 text-brand-blue" />}
                           {selectedMethod === 'card' && <CreditCard className="w-6 h-6 text-brand-blue" />}
                           {selectedMethod === 'netbanking' && <Globe className="w-6 h-6 text-brand-blue" />}
                           <h4 className="text-xs font-black uppercase tracking-widest text-gray-900 italic">Enter Details</h4>
                         </div>
                         <div className="text-right">
                           <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest mb-1">Payment Amount</p>
                           <p className="text-lg font-black text-brand-blue italic leading-none">₹{total.toLocaleString()}</p>
                         </div>
                      </div>

                      <div className="space-y-6">
                        {selectedMethod === 'upi' && (
                          <div className="space-y-4">
                            <input 
                              type="text" 
                              placeholder="VIRTUAL PAYMENT ADDRESS (VPA)" 
                              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 text-sm font-black uppercase tracking-widest outline-none focus:border-brand-blue transition-all" 
                            />
                            <div className="flex gap-2">
                               {['GOOGLE_PAY', 'PHONE_PE', 'PAYTM'].map(p => (
                                 <button key={p} className="flex-1 border-2 border-gray-100 rounded-xl py-3 text-[9px] font-black hover:border-brand-blue hover:bg-blue-50 transition-all opacity-60 hover:opacity-100 italic">{p}</button>
                               ))}
                            </div>
                          </div>
                        )}

                        {selectedMethod === 'card' && (
                          <div className="space-y-4">
                            <input type="text" placeholder="CARD NUMBER (16 DIGITS)" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 text-sm font-black tracking-[0.3em] outline-none focus:border-brand-blue transition-all" />
                            <div className="grid grid-cols-2 gap-4">
                              <input type="text" placeholder="EXPIRY (MM/YY)" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 text-sm font-black outline-none focus:border-brand-blue transition-all" />
                              <input type="password" placeholder="CVV / CVC" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 text-sm font-black outline-none focus:border-brand-blue transition-all" />
                            </div>
                            <input type="text" placeholder="NAME ON PLASTIC" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 text-sm font-black uppercase outline-none focus:border-brand-blue transition-all" />
                          </div>
                        )}

                        {selectedMethod === 'netbanking' && (
                          <div className="grid grid-cols-2 gap-4">
                            {['SBI_BANK', 'HDFC_BANK', 'ICICI_BANK', 'AXIS_BANK', 'KOTAK', 'BOB'].map(b => (
                              <button key={b} className="bg-white border-2 border-gray-100 rounded-2xl py-5 text-[10px] font-black hover:border-brand-blue hover:bg-blue-50 transition-all tracking-widest italic">{b.replace('_', ' ')}</button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <button 
                      onClick={handleGatewayContinue} 
                      className="w-full bg-brand-blue text-white py-5 rounded-3xl font-black text-sm uppercase tracking-[0.4em] flex items-center justify-center gap-3 active:scale-95 shadow-2xl shadow-blue-500/40 transition-all group"
                    >
                      AUTH & PAY SECURELY
                      <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </button>
                    
                    <div className="flex items-center justify-center gap-4 py-4">
                       <div className="h-px bg-gray-300 flex-1" />
                       <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest italic">Encrypted by RE Pay</p>
                       <div className="h-px bg-gray-300 flex-1" />
                    </div>
                  </motion.div>
                </div>
              </div>
            )}

            {/* Step 5: OTP / Final Verification */}
            {step === 5 && (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-white">
                <div className="w-20 h-20 bg-blue-50 text-brand-blue rounded-3xl flex items-center justify-center mb-10 shadow-xl shadow-blue-100 animate-pulse">
                  <Smartphone className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-gray-900 italic uppercase mb-2">Final Verification</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-8">Secure PIN / OTP sent to your linked phone</p>
                
                <div className="flex gap-3 mb-10">
                   {[1,2,3,4,5,6].map(i => (
                     <div key={i} className="w-10 h-14 bg-gray-50 border-2 border-gray-100 rounded-xl flex items-center justify-center">
                        <div className="w-2 h-2 bg-brand-blue/30 rounded-full" />
                     </div>
                   ))}
                </div>

                <div className="flex flex-col items-center gap-4 w-full">
                  <div className="flex items-center gap-2 text-[10px] font-black text-brand-blue uppercase animate-pulse">
                     <div className="w-2 h-2 bg-brand-blue rounded-full" />
                     Authenticating legal transaction...
                  </div>
                  <button onClick={handleCancelGateway} className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] hover:text-red-500 transition-colors">Abrupt Cancel</button>
                </div>
              </div>
            )}

            {/* Step 6: Success Portal */}
            {step === 6 && (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center bg-white">
                <motion.div 
                   initial={{ scale: 0, rotate: -45 }} 
                   animate={{ scale: 1, rotate: 0 }} 
                   className="w-28 h-28 bg-green-50 text-green-600 rounded-[2.5rem] flex items-center justify-center mb-10 shadow-2xl shadow-green-100"
                >
                  <CheckCircle2 className="w-14 h-14" />
                </motion.div>
                <h3 className="text-2xl font-black text-gray-900 italic uppercase mb-2">Order Confirmed</h3>
                <p className="text-gray-500 text-[11px] font-black uppercase tracking-widest mb-10 leading-relaxed max-w-xs">
                  Provisional delivery for <span className="text-brand-blue font-black underline">{shippingInfo.fullName}</span> <br /> has been successfully logged.
                </p>
                
                <div className="bg-gray-50 p-7 rounded-[2rem] border border-gray-100 w-full mb-10 space-y-5 shadow-sm">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase">
                    <span className="text-gray-400 tracking-widest">Transaction:</span>
                    <span className="text-brand-blue tracking-[0.2em] italic font-black">RE-{selectedMethod?.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase">
                    <span className="text-gray-400 tracking-widest">Clinical Dest:</span>
                    <span className="text-gray-900 tracking-widest">{shippingInfo.pincode}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-gray-200 pt-4 text-[10px] font-black uppercase">
                    <span className="text-gray-400 tracking-widest font-black">Ref ID:</span>
                    <span className="text-gray-900 tracking-[0.2em]">#RAJ-{Math.floor(Math.random() * 9999999)}</span>
                  </div>
                </div>

                <button onClick={onSuccess} className="w-full bg-brand-blue text-white py-5 rounded-3xl font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-blue-500/30 active:scale-95 transition-all">
                  RETURN TO CONSOLE
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}



