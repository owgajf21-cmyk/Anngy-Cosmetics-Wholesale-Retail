import React, { useState, useEffect } from "react";
import { Star, ShieldCheck, Truck, DollarSign, Clock, HelpCircle, MessageSquare, ArrowRight, Sparkles, Award, Users, Percent } from "lucide-react";
import { Product, BlogPost, Review } from "../types";
import ProductCard from "./ProductCard";

interface HeroSectionProps {
  products: Product[];
  blogs: BlogPost[];
  reviews: Review[];
  categories: { id: string; name: string; count: number; image: string }[];
  brands: { name: string; logo: string }[];
  onNavigate: (tab: string) => void;
  onSelectCategory: (category: string) => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export default function HeroSection({
  products,
  blogs,
  reviews,
  categories,
  brands,
  onNavigate,
  onSelectCategory,
  onViewProduct,
  onAddToCart,
  onBuyNow
}: HeroSectionProps) {
  // Countdown Timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 16, minutes: 24, seconds: 51 });
  const [activeReviewType, setActiveReviewType] = useState<"all" | "retail" | "business">("all");

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 }; // loop daily
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredReviews = reviews.filter(rev => {
    if (activeReviewType === "all") return true;
    return rev.type === activeReviewType;
  });

  return (
    <div className="space-y-16 pb-16 animate-fadeIn">
      {/* HERO BANNER - Luxurious editorial grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-[#EAE6DF] border-b border-[#EAE6DF] overflow-hidden">
        {/* Left Side: Elegant Text */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-16 lg:p-20 flex flex-col justify-center relative min-h-[480px]">
          <div className="absolute inset-0 bg-[#EFECE9] opacity-30"></div>
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-2 text-[#D4AF37]">
              <Sparkles className="h-4.5 w-4.5 animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold">Premium Beauty Curation</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-medium leading-[1.05] text-[#2D2926]">
              Your Trusted <br />
              <span className="italic">Beauty Partner</span>
            </h1>
            
            <p className="text-[#6B6661] text-sm sm:text-base leading-relaxed max-w-lg">
              Shop 100% authentic cosmetics, makeup, and advanced skincare from top world brands at unbeatable retail and wholesale prices.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => onNavigate("shop")}
                className="bg-black text-white hover:bg-[#D4AF37] hover:scale-[1.01] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer shadow-sm"
              >
                Shop Now
              </button>
              <button
                onClick={() => onNavigate("wholesale")}
                className="border border-[#2D2926] text-[#2D2926] hover:bg-black hover:text-white hover:scale-[1.01] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer"
              >
                Get Wholesale Prices
              </button>
            </div>
          </div>

          {/* Luxury Circular Badge floating */}
          <div className="hidden sm:flex absolute -bottom-12 -right-12 w-48 h-48 bg-[#FAF7F2] rounded-full border border-[#D4AF37]/20 items-center justify-center">
            <div className="w-40 h-40 bg-white rounded-full flex flex-col items-center justify-center shadow-xl p-4 text-center">
              <span className="text-[36px] font-serif font-bold text-[#2D2926] leading-none">100%</span>
              <span className="text-[9px] uppercase tracking-widest text-[#6B6661] font-semibold mt-1">Authentic<br />Guarantee</span>
            </div>
          </div>
        </div>

        {/* Right Side: Visual banner teaser and list */}
        <div className="lg:col-span-5 grid grid-rows-2 gap-px bg-[#EAE6DF]">
          {/* Top block: Bulk Wholesale partners invitation */}
          <div className="bg-[#2D2926] p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full border border-[#D4AF37]/15"></div>
            <div>
              <div className="flex items-center gap-1.5 text-[#D4AF37] mb-2">
                <Award className="h-4 w-4" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">Wholesale Program</span>
              </div>
              <h2 className="text-2xl font-serif text-[#FCFBF8] mb-4">Become Our Wholesale Partner</h2>
              <ul className="space-y-2.5 text-xs text-[#EFECE9]/80 mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  Exclusive bulk pricing & tier discounts
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  Direct shipping & dedicated account manager
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                  Perfect for shops, beauty salons, and spas
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate("wholesale")}
              className="w-full bg-white hover:bg-[#D4AF37] text-black hover:text-white py-3.5 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border border-white/10"
            >
              Request a Bulk Quote
            </button>
          </div>

          {/* Bottom block: Image feature card */}
          <div className="bg-white p-8 flex flex-col justify-between">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-lg font-serif font-medium text-[#1A1A1A]">Beauty Specialties</h2>
              <button
                onClick={() => onNavigate("shop")}
                className="text-[10px] uppercase underline tracking-widest text-[#6B6661] hover:text-black font-semibold"
              >
                Browse All
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div 
                onClick={() => { onSelectCategory("Skincare"); onNavigate("shop"); }}
                className="group cursor-pointer"
              >
                <div className="aspect-square bg-[#F4F1EE] flex items-center justify-center mb-2 overflow-hidden border border-[#EAE6DF]/40">
                  <img 
                    src="https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=300&q=80" 
                    alt="Skincare" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-[#1A1A1A]">Skincare</div>
                <div className="text-[8px] text-[#6B6661] tracking-wider uppercase mt-0.5">Hydration & Anti-Aging</div>
              </div>
              <div 
                onClick={() => { onSelectCategory("Makeup"); onNavigate("shop"); }}
                className="group cursor-pointer"
              >
                <div className="aspect-square bg-[#F4F1EE] flex items-center justify-center mb-2 overflow-hidden border border-[#EAE6DF]/40">
                  <img 
                    src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80" 
                    alt="Makeup" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-[#1A1A1A]">Makeup</div>
                <div className="text-[8px] text-[#6B6661] tracking-wider uppercase mt-0.5">Global Cosmetics</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST VALUES SECTION */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-6 gap-x-4 py-8 px-6 bg-white border border-[#EAE6DF]">
          <div className="flex flex-col items-center text-center p-3">
            <ShieldCheck className="h-6 w-6 text-[#D4AF37] mb-2" />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">100% Authentic</h4>
            <p className="text-[9px] text-[#6B6661] mt-1 uppercase">Direct manufacturers</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 border-l border-[#EAE6DF]/50 max-sm:border-none">
            <DollarSign className="h-6 w-6 text-[#D4AF37] mb-2" />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Competitive Wholesale</h4>
            <p className="text-[9px] text-[#6B6661] mt-1 uppercase">Tier discounts</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 border-l border-[#EAE6DF]/50 max-sm:border-none">
            <Truck className="h-6 w-6 text-[#D4AF37] mb-2" />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Nationwide Delivery</h4>
            <p className="text-[9px] text-[#6B6661] mt-1 uppercase">Fast 1-3 business days</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 border-l border-[#EAE6DF]/50 max-sm:border-none">
            <Award className="h-6 w-6 text-[#D4AF37] mb-2" />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Secure Payments</h4>
            <p className="text-[9px] text-[#6B6661] mt-1 uppercase">128-bit encryption</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 border-l border-[#EAE6DF]/50 max-sm:border-none">
            <Users className="h-6 w-6 text-[#D4AF37] mb-2" />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Excellent Support</h4>
            <p className="text-[9px] text-[#6B6661] mt-1 uppercase">Instant WhatsApp chat</p>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">Beautiful Selections</span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A]">Shop by Category</h2>
          <p className="text-xs text-[#6B6661] mt-1 max-w-md mx-auto">Explore our curated channels of premium and high-performance cosmetics.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                onNavigate("shop");
              }}
              className="group bg-white border border-[#EAE6DF] hover:border-[#D4AF37] p-4 text-center cursor-pointer transition-all duration-300"
            >
              <div className="aspect-square w-full bg-[#F4F1EE] overflow-hidden mb-3 relative">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] group-hover:text-[#D4AF37]">
                {cat.name}
              </h3>
              <p className="text-[9px] text-[#6B6661] tracking-wider uppercase mt-1">
                {cat.count} Products
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIAL COUNTDOWN FLASH SALE BANNER */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-[#2D2926] text-white p-8 sm:p-12 relative overflow-hidden border border-[#EAE6DF]/10">
          {/* Decorative lines */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full border border-[#D4AF37]/10 -translate-y-1/3 translate-x-1/3"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Offer details */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1">
                <Percent className="h-3.5 w-3.5" />
                <span>Weekly Deal Selection</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif text-[#FCFBF8]">
                Buy 2 Get 1 Free on all <span className="italic">L'Oréal</span> Products
              </h3>
              <p className="text-xs text-[#FCFBF8]/80 leading-relaxed max-w-lg">
                Revitalize your skin or refill your retail counter with L'Oréal's globally loved serums and cosmetics. Free nationwide shipping applied. Discount automatically integrated.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-widest">Offers Ends In:</span>
                <div className="flex gap-2 font-mono text-xs font-bold text-black">
                  <div className="bg-white px-2.5 py-1.5 rounded-sm flex flex-col items-center min-w-[36px]">
                    <span>{timeLeft.hours.toString().padStart(2, "0")}</span>
                    <span className="text-[7px] uppercase tracking-tighter text-[#6B6661] -mt-0.5">Hrs</span>
                  </div>
                  <div className="text-white flex items-center justify-center font-serif text-lg">:</div>
                  <div className="bg-white px-2.5 py-1.5 rounded-sm flex flex-col items-center min-w-[36px]">
                    <span>{timeLeft.minutes.toString().padStart(2, "0")}</span>
                    <span className="text-[7px] uppercase tracking-tighter text-[#6B6661] -mt-0.5">Min</span>
                  </div>
                  <div className="text-white flex items-center justify-center font-serif text-lg">:</div>
                  <div className="bg-white px-2.5 py-1.5 rounded-sm flex flex-col items-center min-w-[36px]">
                    <span className="text-[#D4AF37]">{timeLeft.seconds.toString().padStart(2, "0")}</span>
                    <span className="text-[7px] uppercase tracking-tighter text-[#6B6661] -mt-0.5">Sec</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick action button container */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
              <div className="bg-white/5 border border-white/10 p-5 rounded-sm flex-1">
                <div className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-1">Wholesale Buyers Coupon</div>
                <div className="text-sm font-semibold mb-2">Save an Extra 15% on bulk orders over $800</div>
                <div className="font-mono text-xs text-[#D4AF37] font-bold select-all tracking-wider bg-white/10 px-3 py-1.5 inline-block">
                  ANNGYSBULK
                </div>
              </div>
              <button
                onClick={() => {
                  onSelectCategory("Skincare");
                  onNavigate("shop");
                }}
                className="bg-[#D4AF37] hover:bg-white text-black px-8 py-4 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer text-center"
              >
                Browse Deal Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">Top Curation</span>
            <h2 className="text-3xl font-serif font-medium text-[#1A1A1A]">Featured Authentic Products</h2>
          </div>
          <button
            onClick={() => onNavigate("shop")}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:text-[#D4AF37] group transition-colors cursor-pointer"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onViewDetails={onViewProduct}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </section>

      {/* WHOLESALE CALLOUT BLOCK */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-white border border-[#EAE6DF] grid grid-cols-1 lg:grid-cols-12 gap-px overflow-hidden">
          {/* Content */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
            <div>
              <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block mb-2">Buy in Bulk & Save More</span>
              <h3 className="text-2xl sm:text-3xl font-serif text-[#2D2926] mb-4">Dedicated Supply Channel</h3>
              <p className="text-xs text-[#6B6661] leading-relaxed mb-8 max-w-xl">
                We supply global authentic cosmetics directly. Ideal for established salons, online resellers, physical beauty boutiques, and bulk exporters. Fill out our simplified quotation sheet and receive specialized pricing files directly.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 text-xs font-bold text-[#1A1A1A] tracking-wider uppercase mb-8">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
                  Beauty Shops
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
                  Beauty Salons
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
                  Luxury Spas
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
                  Supermarkets
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
                  Online Sellers
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
                  Bulk Exporters
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={() => onNavigate("wholesale")}
                className="bg-black hover:bg-[#D4AF37] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Request Wholesale Quote
              </button>
            </div>
          </div>

          {/* Graphical/Promo side */}
          <div className="lg:col-span-5 bg-[#FAF7F2] p-8 sm:p-12 flex flex-col justify-center relative border-l border-[#EAE6DF]/60">
            <div className="space-y-5">
              <div className="p-4 bg-white border border-[#EAE6DF]">
                <h4 className="text-xs font-bold uppercase text-black mb-1">Tier 1 Wholesale Savings</h4>
                <p className="text-[10px] text-[#6B6661] leading-relaxed">Orders over $500 enjoy up to 25% off direct MSRP retail rates.</p>
              </div>
              <div className="p-4 bg-white border border-[#EAE6DF]">
                <h4 className="text-xs font-bold uppercase text-black mb-1">Tier 2 Enterprise Savings</h4>
                <p className="text-[10px] text-[#6B6661] leading-relaxed">Bulk orders over $2,000 unlock custom global freight arrangements & 45% discount structures.</p>
              </div>
              <div className="p-4 bg-white border border-[#EAE6DF]">
                <h4 className="text-xs font-bold uppercase text-black mb-1">Direct Brand Assortments</h4>
                <p className="text-[10px] text-[#6B6661] leading-relaxed">Direct containers of CeraVe, Maybelline, and L'Oréal with certified certificate files.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ANNGYS COSMETICS */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">Our Integrity</span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A]">Why Choose Anngys Cosmetics</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#EAE6DF] p-8 relative">
            <div className="w-10 h-10 bg-[#FAF7F2] rounded-full border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] mb-5">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-serif font-semibold uppercase tracking-wider text-[#1A1A1A] mb-2">Genuine Products Only</h3>
            <p className="text-xs text-[#6B6661] leading-relaxed">
              We stand strongly by authenticity. Every shipment can be batch code verified. We bypass middle brokers to receive products directly from official brand centers.
            </p>
          </div>

          <div className="bg-white border border-[#EAE6DF] p-8 relative">
            <div className="w-10 h-10 bg-[#FAF7F2] rounded-full border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] mb-5">
              <DollarSign className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-serif font-semibold uppercase tracking-wider text-[#1A1A1A] mb-2">Affordable Prices & Tiers</h3>
            <p className="text-xs text-[#6B6661] leading-relaxed">
              Whether you are a retail user purchasing a single cream or a beauty outlet stocking up a full warehouse, we extend the most aggressive pricing schedules in the country.
            </p>
          </div>

          <div className="bg-white border border-[#EAE6DF] p-8 relative">
            <div className="w-10 h-10 bg-[#FAF7F2] rounded-full border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] mb-5">
              <Truck className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-serif font-semibold uppercase tracking-wider text-[#1A1A1A] mb-2">Fast Nationwide Delivery</h3>
            <p className="text-xs text-[#6B6661] leading-relaxed">
              No long cargo delays. Our localized distribution networks mean that all retail and wholesale shipments leave our facility within 24 hours of confirmation.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED BRANDS STRIP */}
      <section className="bg-white border-y border-[#EAE6DF] py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-6">
            <span className="text-[#D4AF37] text-[9px] font-bold uppercase tracking-[0.2em]">Authorized Supplier Partnerships</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16">
            {brands.map((b, idx) => (
              <div 
                key={idx} 
                onClick={() => onNavigate("shop")}
                className="h-8 opacity-65 hover:opacity-100 transition-opacity cursor-pointer flex items-center text-xs font-serif font-black tracking-widest text-[#2D2926] bg-[#FAF7F2] px-4 py-1 border border-[#EAE6DF]/60 uppercase"
              >
                {b.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">Direct Reviews</span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A]">Customer Testimonials</h2>
          
          {/* Toggles */}
          <div className="flex justify-center gap-2 mt-6">
            <button
              onClick={() => setActiveReviewType("all")}
              className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-wider border rounded-full transition-colors cursor-pointer ${
                activeReviewType === "all" ? "bg-black text-white border-black" : "bg-white text-[#6B6661] border-[#EAE6DF]"
              }`}
            >
              All Reviews
            </button>
            <button
              onClick={() => setActiveReviewType("business")}
              className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-wider border rounded-full transition-colors cursor-pointer ${
                activeReviewType === "business" ? "bg-black text-white border-black" : "bg-white text-[#6B6661] border-[#EAE6DF]"
              }`}
            >
              Salons & Spas (Wholesale)
            </button>
            <button
              onClick={() => setActiveReviewType("retail")}
              className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-wider border rounded-full transition-colors cursor-pointer ${
                activeReviewType === "retail" ? "bg-black text-white border-black" : "bg-white text-[#6B6661] border-[#EAE6DF]"
              }`}
            >
              Personal Care (Retail)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.slice(0, 4).map((rev) => (
            <div key={rev.id} className="bg-white border border-[#EAE6DF] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#6B6661] leading-relaxed italic mb-6">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#EAE6DF]/60">
                {rev.avatar ? (
                  <img src={rev.avatar} alt={rev.userName} className="w-10 h-10 rounded-full object-cover border border-[#EAE6DF]" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#EAE6DF] flex items-center justify-center text-xs text-[#6B6661] font-bold">
                    {rev.userName[0]}
                  </div>
                )}
                <div>
                  <h4 className="text-xs font-bold text-black">{rev.userName}</h4>
                  <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider text-[#6B6661] mt-0.5">
                    <span>{rev.date}</span>
                    <span>•</span>
                    <span className="text-[#D4AF37] font-semibold">{rev.type === "business" ? "Wholesale Partner" : "Retail Customer"}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BEAUTY TIPS (BLOGS) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] block mb-2">Skincare & Makeup Insights</span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A]">Latest Beauty Tips</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map((blog) => (
            <div 
              key={blog.id} 
              onClick={() => {
                onNavigate(`blog-${blog.id}`);
              }}
              className="group bg-white border border-[#EAE6DF] hover:border-[#D4AF37] transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="aspect-[16/10] bg-[#F4F1EE] overflow-hidden relative">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#FAF7F2] text-black text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border border-[#EAE6DF]/60">
                    {blog.category}
                  </span>
                </div>
                <div className="p-5">
                  <span className="text-[9px] uppercase tracking-wider text-[#6B6661]">{blog.date} • {blog.readTime}</span>
                  <h3 className="text-base font-serif font-semibold text-[#1A1A1A] mt-2 group-hover:text-[#D4AF37] transition-colors leading-snug line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-[#6B6661] leading-relaxed mt-2 line-clamp-3">
                    {blog.excerpt}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <span className="text-[10px] font-bold uppercase tracking-widest text-black group-hover:text-[#D4AF37] flex items-center gap-1">
                  Read Article
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-[#FAF7F2] border border-[#EAE6DF] p-8 sm:p-16 text-center max-w-3xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4AF37]/5 rounded-full border border-[#D4AF37]/10 -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block">Join Anngys Circle</span>
            <h2 className="text-3xl font-serif text-[#1A1A1A]">Stay Beautiful. Stay Updated.</h2>
            <p className="text-xs text-[#6B6661] leading-relaxed max-w-md mx-auto">
              Subscribe to receive weekly beauty insights, exclusive retail codes, and fast notifications whenever container bulk cosmetics arrive.
            </p>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing! Check your email for exclusive discounts.");
              }}
              className="flex flex-col sm:flex-row gap-2 pt-4 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                className="flex-1 bg-white border border-[#EAE6DF] text-xs px-4 py-3.5 focus:outline-none focus:border-[#D4AF37] text-black rounded-sm"
              />
              <button
                type="submit"
                className="bg-black hover:bg-[#D4AF37] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer rounded-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
