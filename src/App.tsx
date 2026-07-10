import React, { useState, useEffect } from "react";
import { 
  Sparkles, ShieldCheck, MapPin, Phone, Mail, Clock, HelpCircle, 
  MessageSquare, Star, ArrowRight, Check, Award, Compass, Heart, Users 
} from "lucide-react";

// Components
import Header from "./components/Header";
import AIAssistant from "./components/AIAssistant";
import ExitIntentPopup from "./components/ExitIntentPopup";
import HeroSection from "./components/HeroSection";
import ShopCatalog from "./components/ShopCatalog";
import ProductDetails from "./components/ProductDetails";
import CartSidebar from "./components/CartSidebar";
import AccountPanel from "./components/AccountPanel";
import CheckoutPage from "./components/CheckoutPage";
import WholesaleForm from "./components/WholesaleForm";

// Mock Data & Types
import { Product, BlogPost, Review, CartItem, Order, UserProfile } from "./types";
import { PRODUCTS, CATEGORIES, BRANDS, BLOG_POSTS, REVIEWS, FAQS } from "./data";

export default function App() {
  // Navigation & Curation State
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  // E-commerce & Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [redeemedPointsDiscount, setRedeemedPointsDiscount] = useState<number>(0);

  // User Profile & Order State (Simulated Persistent Store)
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: "USR-9281",
    name: "Amanda Sterling",
    email: "amanda@sterlingbeauty.com",
    phone: "+1 (555) 019-2834",
    address: "104 Prestige Way, Manhattan",
    city: "New York",
    postalCode: "10012",
    tier: "Gold VIP",
    loyaltyPoints: 350
  });

  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-92810",
      date: "May 12, 2026",
      totalAmount: 114.50,
      status: "Delivered",
      items: [
        {
          productId: "p1",
          productName: "Hydrating Facial Cleanser",
          quantity: 2,
          pricePaid: 15.00,
          image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80"
        },
        {
          productId: "p3",
          productName: "Double Wear Foundation",
          quantity: 1,
          pricePaid: 42.00,
          image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80"
        }
      ],
      trackingNumber: "TRK-900281923"
    }
  ]);

  // Handle automatic scrolling on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab, selectedProduct, selectedBlog]);

  // CART HANDLERS
  const handleAddToCart = (product: Product, quantity: number = 1, customPrice?: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity,
          isWholesalePriceApplied: false,
          customPrice
        }
      ];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, quantity: number = 1) => {
    handleAddToCart(product, quantity);
    setActiveTab("checkout");
  };

  const handleUpdateQty = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleApplyCoupon = (coupon: string | null) => {
    setAppliedCoupon(coupon);
  };

  const handleRedeemPoints = (points: number, discountAmount: number) => {
    setUserProfile(prev => ({
      ...prev,
      loyaltyPoints: Math.max(0, prev.loyaltyPoints - points)
    }));
    setRedeemedPointsDiscount(discountAmount);
  };

  const handlePlaceOrder = (newOrder: Order, loyaltyPointsAwarded: number) => {
    setOrders(prev => [newOrder, ...prev]);
    setUserProfile(prev => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + loyaltyPointsAwarded
    }));
    // Clear cart & checkout helpers
    setCart([]);
    setAppliedCoupon(null);
    setRedeemedPointsDiscount(0);
  };

  const handleAddToWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // WHOLESALE REQ HANDLER
  const handleWholesaleSuccess = (quote: any) => {
    alert(`Wholesale request ${quote.id} logged successfully! Custom spreadsheet has been pushed to registration details.`);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#1A1A1A] font-sans flex flex-col relative antialiased selection:bg-[#D4AF37]/20">
      
      {/* HEADER NAVIGATION */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedProduct(null);
          setSelectedBlog(null);
        }}
        cart={cart}
        wishlist={wishlist}
        setIsCartOpen={setIsCartOpen}
        onSearch={setSearchQuery}
        onSelectCategory={setSelectedCategory}
        setSelectedProduct={setSelectedProduct}
      />

      {/* VIEWPORT BODY ORCHESTRATION */}
      <main className="flex-1 mt-14 sm:mt-16 animate-fadeIn">
        
        {/* HOMEPAGE VIEW */}
        {activeTab === "home" && !selectedProduct && !selectedBlog && (
          <HeroSection
            products={PRODUCTS}
            blogs={BLOG_POSTS}
            reviews={REVIEWS}
            categories={CATEGORIES}
            brands={BRANDS}
            onNavigate={setActiveTab}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setActiveTab("shop");
            }}
            onViewProduct={(p) => {
              setSelectedProduct(p);
              setActiveTab("shop");
            }}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
          />
        )}

        {/* SHOP CATALOGUE / PRODUCT DETAIL Orchestration */}
        {activeTab === "shop" && (
          selectedProduct ? (
            <ProductDetails
              product={selectedProduct}
              allProducts={PRODUCTS}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              onViewProduct={setSelectedProduct}
              onAddToWishlist={handleAddToWishlist}
              isWishlisted={wishlist.some(p => p.id === selectedProduct.id)}
            />
          ) : (
            <ShopCatalog
              products={PRODUCTS}
              categories={CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onViewProduct={setSelectedProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onBuyNow={(p) => handleBuyNow(p, 1)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          )
        )}

        {/* WHOLESALE PARTNER ZONE */}
        {activeTab === "wholesale" && (
          <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block">
                Wholesale Distributor Channel
              </span>
              <h2 className="text-4xl font-serif font-medium text-black">
                Buy in Bulk, Save Big
              </h2>
              <p className="text-xs text-[#6B6661] leading-relaxed">
                Unlock direct pricing of global cosmetics with tiered bulk discount codes. Direct factory batches with batch certificate records. Complete the brief registration to establish your Priority business file.
              </p>
            </div>

            {/* Form & Benefits Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <WholesaleForm onSubmitSuccess={handleWholesaleSuccess} />
              </div>

              {/* Benefits details panel */}
              <div className="lg:col-span-4 bg-white border border-[#EAE6DF] p-6 sm:p-8 space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] border-b border-[#EAE6DF] pb-3">
                  Partner Privileges
                </h4>

                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-[#FAF7F2] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] text-xs font-bold rounded-full flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold uppercase text-black">Up to 45% Off MSRP</h5>
                      <p className="text-[10px] text-[#6B6661] leading-relaxed mt-1">Unlock raw wholesale costs on containers of skincare and luxury makeup.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-[#FAF7F2] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] text-xs font-bold rounded-full flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold uppercase text-black">Direct Batch Code Verification</h5>
                      <p className="text-[10px] text-[#6B6661] leading-relaxed mt-1">Every wholesale box includes certified batch verification codes directly from EU/US factories.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-[#FAF7F2] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] text-xs font-bold rounded-full flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold uppercase text-black">Dedicated Freight Delivery</h5>
                      <p className="text-[10px] text-[#6B6661] leading-relaxed mt-1">Free container shipping, custom custom clearances, and quick local delivery across state borders.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABOUT US ZONE */}
        {activeTab === "about" && (
          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12 text-center sm:text-left">
            <div className="text-center space-y-3">
              <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block">
                The Heritage House
              </span>
              <h2 className="text-4xl font-serif text-black font-medium">
                About Anngys Cosmetics
              </h2>
              <p className="text-xs text-[#6B6661] max-w-md mx-auto">Establishing an authentic standard of beauty supply for personal care and bulk business outlets.</p>
            </div>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center bg-white border border-[#EAE6DF] p-6 sm:p-10">
              <div className="space-y-4 text-left">
                <h3 className="text-xl font-serif font-medium text-black">Our Heritage & Mission</h3>
                <p className="text-xs text-[#6B6661] leading-relaxed">
                  Established with a profound dedication to quality, Anngys Cosmetics has grown into a leading wholesale and retail distributor. Our core mission is clear: eliminating grey-market counterfeit cosmetics by delivering direct-manufacturer skincare, fragrance, and tools to beauty salons, online stores, and households nationwide.
                </p>
                <p className="text-xs text-[#6B6661] leading-relaxed">
                  Every product shipped leaves our localized Manhattan warehouse facility in double-sealed protection with full batch files.
                </p>
              </div>
              <div className="aspect-square bg-gray-50 overflow-hidden border border-[#EAE6DF]/60">
                <img 
                  src="https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=600&q=80" 
                  alt="Anngys Heritage" 
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            <section className="space-y-6">
              <h3 className="text-xl font-serif text-center font-medium text-black">Our Three Golden Rules</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-5 border border-[#EAE6DF] bg-white">
                  <h4 className="text-xs font-bold uppercase text-black mb-1">1. Absolute Authenticity</h4>
                  <p className="text-xs text-[#6B6661] leading-relaxed">We bypass secondary distributors to source directly from cosmetic production houses, allowing clean batch records.</p>
                </div>
                <div className="p-5 border border-[#EAE6DF] bg-white">
                  <h4 className="text-xs font-bold uppercase text-black mb-1">2. Price Equality</h4>
                  <p className="text-xs text-[#6B6661] leading-relaxed">By holding significant inventories, we unlock tier discounts usually unavailable to smaller beauty salons.</p>
                </div>
                <div className="p-5 border border-[#EAE6DF] bg-white">
                  <h4 className="text-xs font-bold uppercase text-black mb-1">3. Direct Consultations</h4>
                  <p className="text-xs text-[#6B6661] leading-relaxed">Whether using our bespoke AI consultant or calling our direct WhatsApp line, our clients receive personalized cosmetic care.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* BLOG POSTS ZONE */}
        {activeTab.startsWith("blog") && (
          <div className="max-w-4xl mx-auto px-6 py-12 space-y-10">
            {selectedBlog ? (
              // Detailed blog post view
              <article className="space-y-6 text-left">
                <button
                  onClick={() => setSelectedBlog(null)}
                  className="text-xs font-bold uppercase tracking-wider text-[#6B6661] hover:text-black flex items-center gap-1 cursor-pointer"
                >
                  ← Back to Articles List
                </button>

                <div className="space-y-3">
                  <span className="bg-[#FAF7F2] text-[#D4AF37] text-[9px] font-bold uppercase px-3 py-1 border border-[#EAE6DF]">
                    {selectedBlog.category}
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-serif text-black font-medium leading-tight">{selectedBlog.title}</h1>
                  <div className="text-[10px] uppercase tracking-wide text-[#6B6661]">{selectedBlog.date} • {selectedBlog.readTime}</div>
                </div>

                <div className="aspect-[16/9] bg-gray-100 overflow-hidden border border-[#EAE6DF]">
                  <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-full object-cover" />
                </div>

                <div className="text-xs text-[#2D2926] leading-relaxed whitespace-pre-wrap font-light space-y-4">
                  <p>{selectedBlog.excerpt}</p>
                  <p className="pt-2">
                    A beautiful, radiant skin starts with clean biological ingredients. Scientific studies have continually demonstrated that maintaining moisture levels across your skin's upper barrier layers optimizes absorption of nutrients, reducing skin inflammation.
                  </p>
                  <p className="font-bold text-black border-l-2 border-[#D4AF37] pl-4 italic bg-[#FAF7F2] py-4">
                    "The difference between standard cosmetics and certified authentic formulations lies purely in molecular testing."
                  </p>
                  <p>
                    Always ensure your cosmetics are purchased from authorized distributors where container shipment temperatures are climate-controlled. At Anngys Cosmetics, we ensure complete authenticity and temperature storage monitoring so you receive maximum vitamin activation in every drop.
                  </p>
                </div>
              </article>
            ) : (
              // Blog catalog
              <div className="space-y-12">
                <div className="text-center space-y-3">
                  <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block">
                    Beauty Diaries
                  </span>
                  <h2 className="text-4xl font-serif text-black font-medium">
                    Skincare, Hair & Beauty Tips
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  {BLOG_POSTS.map(blog => (
                    <div 
                      key={blog.id} 
                      onClick={() => setSelectedBlog(blog)}
                      className="group cursor-pointer border border-[#EAE6DF] bg-white hover:border-[#D4AF37] transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/10] overflow-hidden bg-[#FAF7F2]">
                          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-101 transition-transform" />
                        </div>
                        <div className="p-5 space-y-2">
                          <span className="text-[9px] uppercase tracking-wider text-[#6B6661]">{blog.date} • {blog.readTime}</span>
                          <h3 className="text-base font-serif font-semibold text-black group-hover:text-[#D4AF37]">{blog.title}</h3>
                          <p className="text-xs text-[#6B6661] leading-relaxed line-clamp-3">{blog.excerpt}</p>
                        </div>
                      </div>
                      <span className="p-5 pt-0 text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-1 group-hover:text-[#D4AF37]">
                        Read Entry →
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* CONTACT US ZONE */}
        {activeTab === "contact" && (
          <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
            <div className="text-center space-y-3">
              <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block">
                Direct Assistance Channels
              </span>
              <h2 className="text-4xl font-serif text-black font-medium">
                Contact Anngys Cosmetics
              </h2>
              <p className="text-xs text-[#6B6661]">Speak with a Beauty Specialist or an Enterprise account coordinator.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start text-left">
              
              {/* Form */}
              <form 
                onSubmit={(e) => { e.preventDefault(); alert("Thank you! Your query has been logged."); }}
                className="bg-white border border-[#EAE6DF] p-6 sm:p-8 space-y-4"
              >
                <h3 className="text-xs font-bold uppercase tracking-widest text-black border-b border-[#EAE6DF] pb-2">
                  Send a Message
                </h3>
                
                <div>
                  <label className="block text-[9px] uppercase font-bold text-black mb-1">Your Name</label>
                  <input type="text" required className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-3.5 py-2.5 rounded-sm text-black" />
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold text-black mb-1">Your Email</label>
                  <input type="email" required className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-3.5 py-2.5 rounded-sm text-black" />
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold text-black mb-1">Message / Business query</label>
                  <textarea rows={4} required className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-3.5 py-2.5 rounded-sm text-black resize-none"></textarea>
                </div>

                <button type="submit" className="w-full bg-black text-white text-xs font-bold uppercase py-3.5 tracking-widest hover:bg-[#D4AF37] transition-colors cursor-pointer">
                  Submit Query
                </button>
              </form>

              {/* Details & Map */}
              <div className="space-y-6">
                <div className="space-y-4 text-xs text-[#6B6661] leading-relaxed">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-black border-b border-[#EAE6DF] pb-2">
                    Our HQ & Contact Channels
                  </h3>

                  <div className="flex gap-2.5">
                    <MapPin className="h-4.5 w-4.5 text-[#D4AF37] flex-shrink-0" />
                    <div>
                      <span className="font-bold text-black block mb-0.5">Physical HQ Address</span>
                      <span>104 Prestige Way, Soho, Manhattan, NY 10012</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <Phone className="h-4.5 w-4.5 text-[#D4AF37] flex-shrink-0" />
                    <div>
                      <span className="font-bold text-black block mb-0.5">Priority Support Lines</span>
                      <span>+1 (555) 019-2834</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <Mail className="h-4.5 w-4.5 text-[#D4AF37] flex-shrink-0" />
                    <div>
                      <span className="font-bold text-black block mb-0.5">Corporate Email</span>
                      <span>support@anngyscosmetics.com</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <Clock className="h-4.5 w-4.5 text-[#D4AF37] flex-shrink-0" />
                    <div>
                      <span className="font-bold text-black block mb-0.5">Business Hours</span>
                      <span>Monday – Friday: 09:00 AM – 06:00 PM EST</span>
                    </div>
                  </div>
                </div>

                {/* Styled Map Block */}
                <div className="border border-[#EAE6DF] bg-[#FAF7F2] p-4 text-center rounded-sm">
                  <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block mb-1">Our Location Map Pin</span>
                  <div className="h-32 bg-gray-100 border border-[#EAE6DF] flex flex-col items-center justify-center text-[#6B6661] text-[10px] uppercase font-mono">
                    <Compass className="h-6 w-6 text-[#D4AF37] animate-spin-slow mb-1" />
                    <span>Latitude: 40.7259° N</span>
                    <span>Longitude: 74.0012° W</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CUSTOMER HUB ZONE */}
        {activeTab === "account" && (
          <AccountPanel
            userProfile={userProfile}
            orders={orders}
            wishlist={wishlist}
            onRemoveFromWishlist={(id) => {
              const p = PRODUCTS.find(prod => prod.id === id);
              if (p) handleAddToWishlist(p);
            }}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onNavigateToCatalog={() => {
              setActiveTab("shop");
              setSelectedProduct(null);
            }}
          />
        )}

        {/* SECURE CHECKOUT ZONE */}
        {activeTab === "checkout" && (
          <CheckoutPage
            cart={cart}
            userProfile={userProfile}
            appliedCoupon={appliedCoupon}
            redeemedPointsDiscount={redeemedPointsDiscount}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={(tab) => {
              setActiveTab(tab);
              setSelectedProduct(null);
            }}
          />
        )}

      </main>

      {/* FOOTER BLOCK */}
      <footer className="bg-[#2D2926] text-[#FCFBF8] border-t border-[#EAE6DF]/10 py-16 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-left">
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl tracking-widest uppercase font-black text-white">Anngys</h3>
            <p className="text-xs text-[#EFECE9]/60 leading-relaxed">
              We supply globally certified 100% authentic cosmetics, skincare, fragrance, and advanced beauty tools directly to physical outlets and personal users.
            </p>
            <div className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
              ✔ Authorized Global Importer
            </div>
          </div>

          {/* Column 2: Shop links */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#D4AF37]">Explore Selections</h4>
            <ul className="space-y-2 text-xs text-[#EFECE9]/70">
              <li>
                <button 
                  onClick={() => { setSelectedCategory("Skincare"); setActiveTab("shop"); setSelectedProduct(null); }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Skincare Hydration
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setSelectedCategory("Makeup"); setActiveTab("shop"); setSelectedProduct(null); }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Premium Makeup
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setSelectedCategory("Hair Care"); setActiveTab("shop"); setSelectedProduct(null); }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Hair Care Treatments
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setSelectedCategory("Fragrance"); setActiveTab("shop"); setSelectedProduct(null); }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Aromatic Fragrance
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate links */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#D4AF37]">Customer Care</h4>
            <ul className="space-y-2 text-xs text-[#EFECE9]/70">
              <li>
                <button onClick={() => setActiveTab("about")} className="hover:text-white transition-colors cursor-pointer text-left">
                  Our Brand Story
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("wholesale")} className="hover:text-white transition-colors cursor-pointer text-left">
                  Become a Wholesale Partner
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("contact")} className="hover:text-white transition-colors cursor-pointer text-left">
                  Contact Support HQ
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("account")} className="hover:text-white transition-colors cursor-pointer text-left">
                  My Rewards & Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Certifications */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#D4AF37]">Certified Credentials</h4>
            <p className="text-xs text-[#EFECE9]/60 leading-relaxed">
              Our products comply fully with NY Department of Health cosmetics criteria, holding validated lab batch sheets.
            </p>
            <div className="flex gap-2">
              <span className="bg-white/10 px-2 py-1 text-[9px] font-mono rounded-sm">ISO 22716</span>
              <span className="bg-white/10 px-2 py-1 text-[9px] font-mono rounded-sm">GMP Certified</span>
            </div>
          </div>
        </div>

        {/* Underbar */}
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#EFECE9]/50 uppercase tracking-widest gap-4">
          <span>© 2026 Anngys Cosmetics. All Rights Reserved.</span>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-white">Privacy Code</a>
            <a href="#terms" className="hover:text-white">Wholesale Terms</a>
          </div>
        </div>
      </footer>

      {/* FLOATING & MODAL INTERACTION DRAWER ELEMENTS */}
      
      {/* Sliding Shopping Bag Cart */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        loyaltyPoints={userProfile.loyaltyPoints}
        onRedeemPoints={handleRedeemPoints}
        redeemedPointsDiscount={redeemedPointsDiscount}
        onCheckout={() => {
          setIsCartOpen(false);
          setActiveTab("checkout");
        }}
      />

      {/* Floating Beauty & Wholesale Consultant Assistant chatbot */}
      <AIAssistant />

      {/* Exit Intent special discount subscription panel */}
      <ExitIntentPopup onApplyCoupon={handleApplyCoupon} />

    </div>
  );
}
