import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, Truck, ShieldCheck, Lock } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    nameOnCard: ''
  });

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/products');
    }
  }, [cart, navigate]);

  const subtotal = getCartTotal();
  const shippingCost = subtotal > 5000 ? 0 : (shippingMethod === 'standard' ? 150 : 350);
  const total = subtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate API call / processing
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      navigate('/order-success');
    }, 2000);
  };

  if (cart.length === 0) return null;

  // Common input styles for better visibility
  const inputClasses = "w-full bg-white border border-brand-brown/30 p-3 text-brand-dark placeholder-brand-muted/50 focus:outline-none focus:border-brand-terracotta focus:ring-1 focus:ring-brand-terracotta transition-all shadow-sm";

  return (
    <div className="bg-brand-base min-h-screen pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid lg:grid-cols-5 gap-12">
        
        {/* Left Column: Forms (3/5 width) */}
        <div className="lg:col-span-3 space-y-10">
            <h1 className="text-3xl font-serif text-brand-dark mb-8">Checkout</h1>
            
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-12">
                
                {/* Contact Information */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-luxury text-brand-terracotta mb-6 border-b border-brand-peach pb-2">Contact Information</h2>
                    <div className="space-y-4">
                        <div className="group">
                             <label htmlFor="email" className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Email Address</label>
                             <input 
                                required
                                type="email" 
                                name="email" 
                                value={formData.email}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                    </div>
                </section>

                {/* Shipping Address */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-luxury text-brand-terracotta mb-6 border-b border-brand-peach pb-2">Shipping Address</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="group">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">First Name</label>
                             <input 
                                required
                                type="text" 
                                name="firstName" 
                                value={formData.firstName}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                        <div className="group">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Last Name</label>
                             <input 
                                required
                                type="text" 
                                name="lastName" 
                                value={formData.lastName}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                        <div className="group md:col-span-2">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Address</label>
                             <input 
                                required
                                type="text" 
                                name="address" 
                                value={formData.address}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                        <div className="group md:col-span-2">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Apartment, suite, etc. (optional)</label>
                             <input 
                                type="text" 
                                name="apartment" 
                                value={formData.apartment}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                        <div className="group">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">City</label>
                             <input 
                                required
                                type="text" 
                                name="city" 
                                value={formData.city}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                        <div className="group">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">State</label>
                             <input 
                                required
                                type="text" 
                                name="state" 
                                value={formData.state}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                        <div className="group">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">PIN Code</label>
                             <input 
                                required
                                type="text" 
                                name="pincode" 
                                value={formData.pincode}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                        <div className="group">
                             <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Phone</label>
                             <input 
                                required
                                type="tel" 
                                name="phone" 
                                value={formData.phone}
                                onChange={handleChange}
                                className={inputClasses}
                             />
                        </div>
                    </div>
                </section>

                {/* Shipping Method */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-luxury text-brand-terracotta mb-6 border-b border-brand-peach pb-2">Shipping Method</h2>
                    <div className="space-y-3">
                        <label className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${shippingMethod === 'standard' ? 'border-brand-terracotta bg-brand-peach/20 ring-1 ring-brand-terracotta' : 'border-brand-brown/30 bg-white hover:border-brand-terracotta'}`}>
                            <div className="flex items-center">
                                <input 
                                    type="radio" 
                                    name="shippingMethod" 
                                    checked={shippingMethod === 'standard'} 
                                    onChange={() => setShippingMethod('standard')}
                                    className="accent-brand-terracotta mr-3"
                                />
                                <div>
                                    <span className="block text-sm font-medium text-brand-dark">Standard Shipping</span>
                                    <span className="text-xs text-brand-muted">5-7 business days</span>
                                </div>
                            </div>
                            <span className="text-sm font-medium text-brand-dark">
                                {subtotal > 5000 ? 'Free' : '₹150'}
                            </span>
                        </label>
                        <label className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${shippingMethod === 'express' ? 'border-brand-terracotta bg-brand-peach/20 ring-1 ring-brand-terracotta' : 'border-brand-brown/30 bg-white hover:border-brand-terracotta'}`}>
                            <div className="flex items-center">
                                <input 
                                    type="radio" 
                                    name="shippingMethod" 
                                    checked={shippingMethod === 'express'} 
                                    onChange={() => setShippingMethod('express')}
                                    className="accent-brand-terracotta mr-3"
                                />
                                <div>
                                    <span className="block text-sm font-medium text-brand-dark">Express Shipping</span>
                                    <span className="text-xs text-brand-muted">1-2 business days</span>
                                </div>
                            </div>
                            <span className="text-sm font-medium text-brand-dark">
                                {subtotal > 5000 ? '₹350' : '₹350'}
                            </span>
                        </label>
                    </div>
                </section>

                {/* Payment (Mock) */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-luxury text-brand-terracotta mb-6 border-b border-brand-peach pb-2">Payment</h2>
                    <div className="bg-brand-peach/10 border border-brand-peach p-6 rounded-sm">
                        <div className="flex items-center mb-6 text-brand-muted">
                            <Lock className="w-4 h-4 mr-2" />
                            <span className="text-xs">All transactions are secure and encrypted.</span>
                        </div>
                        <div className="space-y-4">
                            <div className="group">
                                <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Card Number</label>
                                <div className="relative">
                                    <input 
                                        required
                                        type="text" 
                                        name="cardNumber"
                                        placeholder="0000 0000 0000 0000"
                                        value={formData.cardNumber}
                                        onChange={handleChange}
                                        className={`${inputClasses} pl-10`}
                                    />
                                    <CreditCard className="w-5 h-5 absolute left-3 top-3.5 text-brand-muted" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="group">
                                    <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Expiration Date</label>
                                    <input 
                                        required
                                        type="text" 
                                        name="expiry"
                                        placeholder="MM / YY"
                                        value={formData.expiry}
                                        onChange={handleChange}
                                        className={inputClasses}
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Security Code</label>
                                    <input 
                                        required
                                        type="text" 
                                        name="cvc"
                                        placeholder="CVC"
                                        value={formData.cvc}
                                        onChange={handleChange}
                                        className={inputClasses}
                                    />
                                </div>
                            </div>
                            <div className="group">
                                <label className="block text-xs uppercase tracking-wide text-brand-muted mb-2">Name on Card</label>
                                <input 
                                    required
                                    type="text" 
                                    name="nameOnCard"
                                    value={formData.nameOnCard}
                                    onChange={handleChange}
                                    className={inputClasses}
                                />
                            </div>
                        </div>
                    </div>
                </section>
                
                {/* Mobile Place Order Button */}
                <button 
                    type="submit"
                    disabled={isProcessing}
                    className="w-full lg:hidden bg-brand-dark text-white py-4 uppercase text-xs font-bold tracking-luxury hover:bg-brand-terracotta transition-colors shadow-lg active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isProcessing ? 'Processing...' : `Pay ₹${total.toLocaleString('en-IN')}`}
                </button>

            </form>
        </div>

        {/* Right Column: Summary (2/5 width) */}
        <div className="lg:col-span-2">
            <div className="bg-white p-6 shadow-sm border border-brand-brown/10 lg:sticky lg:top-32">
                <h2 className="text-xl font-serif text-brand-dark mb-6">Order Summary</h2>
                
                {/* Items */}
                <div className="space-y-4 max-h-80 overflow-y-auto pr-2 mb-6 custom-scrollbar">
                    {cart.map((item) => (
                        <div key={item.id} className="flex gap-4">
                            <div className="w-16 h-16 bg-brand-base overflow-hidden relative border border-brand-peach">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                <span className="absolute top-0 right-0 bg-brand-terracotta text-white text-[10px] w-5 h-5 flex items-center justify-center font-medium">
                                    {item.quantity}
                                </span>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-medium text-brand-dark font-serif">{item.name}</h3>
                                <p className="text-xs text-brand-muted">{item.category}</p>
                            </div>
                            <span className="text-sm font-medium text-brand-brown">
                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Calculations */}
                <div className="space-y-3 border-t border-brand-peach pt-4 mb-6">
                    <div className="flex justify-between text-sm text-brand-brown">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm text-brand-brown">
                        <span>Shipping</span>
                        <span>{shippingCost === 0 ? 'Free' : `₹${shippingCost}`}</span>
                    </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center border-t border-brand-peach pt-4 mb-8">
                    <span className="text-base font-bold text-brand-dark uppercase tracking-wider">Total</span>
                    <span className="text-2xl font-serif text-brand-dark">₹{total.toLocaleString('en-IN')}</span>
                </div>

                {/* Desktop Place Order Button */}
                <button 
                    type="submit"
                    form="checkout-form"
                    disabled={isProcessing}
                    className="hidden lg:block w-full bg-brand-dark text-white py-4 uppercase text-xs font-bold tracking-luxury hover:bg-brand-terracotta transition-colors shadow-lg active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed text-center"
                >
                    {isProcessing ? 'Processing...' : 'Place Order'}
                </button>

                <div className="mt-6 flex flex-col gap-3 text-xs text-brand-muted text-center">
                    <div className="flex items-center justify-center gap-2">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Secure Checkout</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <Truck className="w-4 h-4" />
                        <span>Free Shipping on orders over ₹5,000</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;