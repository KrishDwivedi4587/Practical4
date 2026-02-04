import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-peach text-brand-brown py-16 border-t border-brand-terracotta/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-serif tracking-widest text-brand-dark mb-6">
              Koreasste
            </h2>
            <p className="text-brand-muted text-xs leading-relaxed font-light">
              Redefining artificial jewelry with a touch of modern luxury. Handcrafted pieces for the bold and the beautiful.
            </p>
          </div>

          <div>
             <h3 className="text-xs uppercase tracking-luxury font-bold mb-6 text-brand-terracotta">Shop</h3>
             <ul className="space-y-3 text-sm font-light text-brand-brown">
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">Necklaces</a></li>
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">Earrings</a></li>
             </ul>
          </div>

          <div>
             <h3 className="text-xs uppercase tracking-luxury font-bold mb-6 text-brand-terracotta">Company</h3>
             <ul className="space-y-3 text-sm font-light text-brand-brown">
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-brand-terracotta transition-colors">FAQ</a></li>
             </ul>
          </div>

          <div>
             <h3 className="text-xs uppercase tracking-luxury font-bold mb-6 text-brand-terracotta">Follow Us</h3>
             <div className="flex justify-center md:justify-start space-x-6 text-brand-muted">
               <a href="#" className="hover:text-brand-terracotta transition-colors">Instagram</a>
               <a href="#" className="hover:text-brand-terracotta transition-colors">Pinterest</a>
               <a href="#" className="hover:text-brand-terracotta transition-colors">Facebook</a>
             </div>
             <div className="mt-6">
                <p className="text-xs text-brand-muted mb-2">Subscribe to our newsletter</p>
                <div className="flex border-b border-brand-muted pb-1">
                    <input type="email" placeholder="Your email" className="bg-transparent border-none outline-none text-brand-brown text-sm w-full placeholder-brand-muted/50" />
                    <button className="text-xs uppercase text-brand-terracotta hover:text-brand-dark transition-colors">Join</button>
                </div>
             </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-brand-terracotta/10 text-center">
          <p className="text-brand-muted text-[10px] uppercase tracking-luxury">
            &copy; {new Date().getFullYear()} Koreasste Jewelry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;