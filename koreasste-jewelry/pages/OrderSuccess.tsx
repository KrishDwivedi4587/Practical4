import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess: React.FC = () => {
  // Generate random order ID
  const orderId = Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="bg-brand-base min-h-screen pt-32 pb-24 flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center bg-white p-12 shadow-xl border border-brand-peach animate-fade-in-up">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-brand-peach/30 rounded-full flex items-center justify-center">
             <CheckCircle className="w-10 h-10 text-brand-terracotta" strokeWidth={1.5} />
          </div>
        </div>
        
        <h1 className="text-4xl font-serif text-brand-dark mb-4">Order Confirmed</h1>
        <p className="text-brand-brown font-light mb-8">
          Thank you for choosing Koreasste. Your order has been successfully placed.
        </p>

        <div className="bg-brand-base p-6 mb-8 border border-brand-peach/50">
            <p className="text-xs uppercase tracking-luxury text-brand-muted mb-2">Order Number</p>
            <p className="text-2xl font-serif text-brand-dark">#{orderId}</p>
        </div>

        <p className="text-sm text-brand-muted mb-10 leading-relaxed">
            We have sent a confirmation email to your inbox. We will notify you once your package has shipped.
        </p>

        <Link 
            to="/products"
            className="inline-block w-full bg-brand-dark text-white py-4 uppercase text-xs font-bold tracking-luxury hover:bg-brand-terracotta transition-colors shadow-lg active:scale-[0.99]"
        >
            Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;