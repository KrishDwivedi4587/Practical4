import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { lifestyleProducts } from '../productsData';

const Home: React.FC = () => {
  const featuredProducts = lifestyleProducts.slice(0, 4);

  // Lifestyle Slides Data (Bright, Minimalist White Aesthetic)
  const lifestyleSlides = [
    {
      image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=2070&auto=format&fit=crop",
      title: "Ethereal Glow",
      subtitle: "Pure Gold & Pearl Curations"
    },
    {
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
      title: "Minimalist Grace",
      subtitle: "Clean Lines, Timeless Appeal"
    },
    {
      image: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?q=80&w=2070&auto=format&fit=crop",
      title: "Studio Series",
      subtitle: "Modern Heirloom Jewelry"
    }
  ];

  // BEAUWELL Slides Data (Clean, Clinical White Aesthetic)
  const beauwellSlides = [
    {
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop",
      title: "Pure Science",
      subtitle: "Advanced Skincare Rituals"
    },
    {
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2070&auto=format&fit=crop",
      title: "Cellular Health",
      subtitle: "The Future of Wellness"
    },
    {
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop",
      title: "Modern Purity",
      subtitle: "Holistic NuSkin Innovations"
    }
  ];

  const [lifestyleIndex, setLifestyleIndex] = useState(0);
  const [beauwellIndex, setBeauwellIndex] = useState(0);

  const nextLifestyle = useCallback(() => {
    setLifestyleIndex((prev) => (prev + 1) % lifestyleSlides.length);
  }, [lifestyleSlides.length]);

  const prevLifestyle = () => {
    setLifestyleIndex((prev) => (prev - 1 + lifestyleSlides.length) % lifestyleSlides.length);
  };

  const nextBeauwell = useCallback(() => {
    setBeauwellIndex((prev) => (prev + 1) % beauwellSlides.length);
  }, [beauwellSlides.length]);

  const prevBeauwell = () => {
    setBeauwellIndex((prev) => (prev - 1 + beauwellSlides.length) % beauwellSlides.length);
  };

  useEffect(() => {
    const lifestyleInterval = setInterval(nextLifestyle, 7000);
    const beauwellInterval = setInterval(nextBeauwell, 7500);
    return () => {
      clearInterval(lifestyleInterval);
      clearInterval(beauwellInterval);
    };
  }, [nextLifestyle, nextBeauwell]);

  return (
    <div className="flex flex-col min-h-screen bg-brand-base">
      
      {/* Refined Smooth Hero Slider */}
      <section className="relative h-screen w-full flex flex-col md:flex-row overflow-hidden border-b border-brand-peach/30">
        
        {/* Lifestyle Half */}
        <div className="relative w-full h-1/2 md:h-full md:w-1/2 overflow-hidden group">
          {lifestyleSlides.map((slide, idx) => (
            <div 
              key={idx}
              className={`absolute inset-0 transition-opacity duration-[2000ms] ease-luxury ${idx === lifestyleIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover transition-transform duration-[20s] ease-linear ${idx === lifestyleIndex ? 'scale-110' : 'scale-100'}`}
              />
              <div className="absolute inset-0 bg-white/10"></div>
            </div>
          ))}
          
          {/* Content Layer */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-20 pointer-events-none">
            <div className="p-8 md:p-12 bg-white/70 backdrop-blur-2xl border border-white/50 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.05)] max-w-sm w-full animate-fade-in-up pointer-events-auto">
              <p className="text-brand-terracotta uppercase tracking-[0.4em] text-[10px] mb-4 font-bold">Koreasste Lifestyle</p>
              <h2 key={`life-title-${lifestyleIndex}`} className="text-4xl md:text-5xl font-serif text-brand-dark mb-4 italic leading-tight animate-fade-in">
                {lifestyleSlides[lifestyleIndex].title}
              </h2>
              <div className="w-8 h-[1px] bg-brand-terracotta/30 mx-auto mb-6"></div>
              <p key={`life-sub-${lifestyleIndex}`} className="text-brand-muted font-light text-sm mb-8 tracking-wide uppercase animate-fade-in">
                {lifestyleSlides[lifestyleIndex].subtitle}
              </p>
              <Link
                to="/products"
                className="inline-block bg-brand-dark text-white px-8 py-3 uppercase text-[10px] font-bold tracking-luxury hover:bg-brand-terracotta transition-all duration-500 shadow-xl"
              >
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Controls Overlay */}
          <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-30 pointer-events-none">
            <button 
              onClick={prevLifestyle} 
              className="p-4 bg-brand-dark/5 backdrop-blur-md rounded-full text-brand-dark hover:bg-brand-dark/10 transition-all duration-500 ease-luxury active:scale-90 pointer-events-auto"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextLifestyle} 
              className="p-4 bg-brand-dark/5 backdrop-blur-md rounded-full text-brand-dark hover:bg-brand-dark/10 transition-all duration-500 ease-luxury active:scale-90 pointer-events-auto"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Central Vertical Divider */}
        <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2/3 w-[1px] bg-brand-dark/5 z-40"></div>

        {/* BEAUWELL Half */}
        <div className="relative w-full h-1/2 md:h-full md:w-1/2 overflow-hidden group">
          {beauwellSlides.map((slide, idx) => (
            <div 
              key={idx}
              className={`absolute inset-0 transition-opacity duration-[2000ms] ease-luxury ${idx === beauwellIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover transition-transform duration-[20s] ease-linear ${idx === beauwellIndex ? 'scale-110' : 'scale-100'}`}
              />
              <div className="absolute inset-0 bg-white/10"></div>
            </div>
          ))}

          {/* Content Layer */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-20 pointer-events-none">
            <div className="p-8 md:p-12 bg-white/70 backdrop-blur-2xl border border-white/50 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.05)] max-w-sm w-full animate-fade-in-up pointer-events-auto">
              <p className="text-brand-terracotta uppercase tracking-[0.4em] text-[10px] mb-4 font-bold">BEAUWELL Wellness</p>
              <h2 key={`beau-title-${beauwellIndex}`} className="text-4xl md:text-5xl font-serif text-brand-dark mb-4 italic leading-tight animate-fade-in">
                {beauwellSlides[beauwellIndex].title}
              </h2>
              <div className="w-8 h-[1px] bg-brand-terracotta/30 mx-auto mb-6"></div>
              <p key={`beau-sub-${beauwellIndex}`} className="text-brand-muted font-light text-sm mb-8 tracking-wide uppercase animate-fade-in">
                {beauwellSlides[beauwellIndex].subtitle}
              </p>
              <Link
                to="/beauwell"
                className="inline-block bg-brand-dark text-white px-8 py-3 uppercase text-[10px] font-bold tracking-luxury hover:bg-brand-terracotta transition-all duration-500 shadow-xl"
              >
                Shop Rituals
              </Link>
            </div>
          </div>

          {/* Controls Overlay */}
          <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-30 pointer-events-none">
            <button 
              onClick={prevBeauwell} 
              className="p-4 bg-brand-dark/5 backdrop-blur-md rounded-full text-brand-dark hover:bg-brand-dark/10 transition-all duration-500 ease-luxury active:scale-90 pointer-events-auto"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextBeauwell} 
              className="p-4 bg-brand-dark/5 backdrop-blur-md rounded-full text-brand-dark hover:bg-brand-dark/10 transition-all duration-500 ease-luxury active:scale-90 pointer-events-auto"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Categories Bento Box */}
      <section className="py-32 bg-brand-base">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-20 fade-in-up">
                <span className="text-brand-terracotta uppercase tracking-[0.3em] text-[10px] mb-4 block font-semibold">Our Curation</span>
                <h2 className="text-4xl font-serif text-brand-dark">Shop by Category</h2>
                <div className="w-12 h-[1px] bg-brand-terracotta/50 mx-auto mt-8"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Link to="/products" className="relative group overflow-hidden h-[500px] md:h-[650px] w-full block shadow-lg">
                    <img 
                        src="https://images.unsplash.com/photo-1599643477877-537ef527848f?q=80&w=2070&auto=format&fit=crop" 
                        className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                        alt="Necklaces"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-all duration-700"></div>
                    <div className="absolute bottom-12 left-12">
                        <h3 className="text-white font-serif text-4xl mb-4 italic tracking-wide">Signature Necklaces</h3>
                        <div className="flex items-center text-white text-[10px] uppercase tracking-luxury gap-2 group/btn">
                          <span>View All</span>
                          <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-2 transition-transform" />
                        </div>
                    </div>
                </Link>

                <div className="flex flex-col gap-8">
                    <Link to="/products" className="relative group overflow-hidden h-[310px] w-full block shadow-md">
                        <img 
                            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1974&auto=format&fit=crop" 
                            className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                            alt="Earrings"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-all"></div>
                        <div className="absolute bottom-10 left-10">
                            <h3 className="text-white font-serif text-3xl mb-3 italic">Earrings</h3>
                            <span className="text-white text-[9px] uppercase tracking-luxury border-b border-white/40 pb-1">Shop Collection</span>
                        </div>
                    </Link>
                    <Link to="/products" className="relative group overflow-hidden h-[310px] w-full block shadow-md">
                        <img 
                            src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop" 
                            className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                            alt="Full Sets"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-all"></div>
                        <div className="absolute bottom-10 left-10">
                            <h3 className="text-white font-serif text-3xl mb-3 italic">Curated Sets</h3>
                            <span className="text-white text-[9px] uppercase tracking-luxury border-b border-white/40 pb-1">Shop Collection</span>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-32 bg-brand-peach/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center mb-20 fade-in-up">
            <span className="text-brand-terracotta uppercase tracking-[0.3em] text-[10px] mb-4 font-bold">Latest Drops</span>
            <h2 className="text-4xl font-serif text-brand-dark">The New Season</h2>
            <div className="w-12 h-[1px] bg-brand-terracotta/50 mt-8"></div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-20 text-center fade-in-up">
            <Link to="/products" className="group inline-flex items-center gap-3 text-brand-dark uppercase text-[10px] font-bold tracking-luxury hover:text-brand-terracotta transition-colors">
                View Entire Gallery
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final Brand Statement Section */}
      <section className="bg-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-[700px]">
            <div className="relative h-[500px] md:h-full overflow-hidden group">
                 <img 
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] ease-out group-hover:scale-110" 
                    alt="Koreasste Editorial" 
                />
                <div className="absolute inset-0 bg-brand-dark/10"></div>
            </div>
            <div className="flex flex-col justify-center p-12 md:p-24 bg-brand-base">
                <div className="max-w-md mx-auto md:mx-0 text-center md:text-left fade-in-up">
                    <span className="text-brand-terracotta text-[10px] uppercase tracking-luxury mb-6 block font-bold">About Our House</span>
                    <h3 className="text-4xl md:text-5xl font-serif italic mb-10 leading-tight text-brand-dark">"Adornments that speak to the soul."</h3>
                    <p className="text-brand-muted font-light leading-relaxed mb-12 text-base italic">
                        At Koreasste, we believe jewelry is more than an accessory—it's an extension of your presence. Our pieces are crafted with scientific precision and artistic passion.
                    </p>
                    <Link to="/about" className="inline-block border border-brand-dark/20 px-10 py-4 text-brand-dark text-[10px] uppercase tracking-luxury hover:bg-brand-dark hover:text-white transition-all duration-500">
                      Our Narrative
                    </Link>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;