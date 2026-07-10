import React, { useState } from "react";
import { Search, Heart, ShoppingBag, User, Phone, MessageSquare, Menu, X, Sparkles, ChevronDown } from "lucide-react";
import { CartItem, Product } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: CartItem[];
  wishlist: Product[];
  setIsCartOpen: (isOpen: boolean) => void;
  onSearch: (query: string) => void;
  onSelectCategory: (category: string | null) => void;
  setSelectedProduct: (product: Product | null) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  cart,
  wishlist,
  setIsCartOpen,
  onSearch,
  onSelectCategory,
  setSelectedProduct
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSelectedProduct(null);
    setActiveTab("shop");
    setMobileMenuOpen(false);
  };

  const navigateToPage = (page: string) => {
    setSelectedProduct(null);
    setActiveTab(page);
    setMobileMenuOpen(false);
  };

  const handleBrandClick = () => {
    onSelectCategory(null);
    navigateToPage("home");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#EAE6DF]">
      {/* Top micro-bar for direct contact and promos - Editorial design */}
      <div className="bg-[#2D2926] text-white text-[10px] px-6 py-2.5 flex flex-col sm:flex-row justify-between items-center gap-2 border-b border-[#EAE6DF]/10">
        <div className="flex items-center gap-2 font-medium tracking-[0.15em] uppercase text-center sm:text-left">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37] animate-pulse" />
          <span>100% Authentic Curation • Free Delivery Over $100 • Wholesale Direct</span>
        </div>
        <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest font-semibold text-[#FCFBF8]/80">
          <a
            href="tel:+1234567890"
            className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
          >
            <Phone className="h-3 w-3 text-[#D4AF37]" />
            <span>Call: +1 234-567-890</span>
          </a>
          <a
            href="https://wa.me/1234567891"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#25D366] hover:text-emerald-300 transition-colors"
          >
            <MessageSquare className="h-3 w-3 fill-current" />
            <span>WhatsApp wholesale</span>
          </a>
        </div>
      </div>

      {/* Main Brand header */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo - Serif Italic Bold Editorial style */}
        <div 
          onClick={handleBrandClick}
          className="flex flex-col cursor-pointer select-none group"
          id="header-logo"
        >
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-serif italic font-black tracking-tight text-[#2D2926] group-hover:text-[#D4AF37] transition-colors">
              ANNGYS
            </span>
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.3em] text-[#6B6661] border-l border-[#EAE6DF] pl-2">
              Cosmetics
            </span>
          </div>
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mt-0.5">
            Wholesale & Retail Hub
          </span>
        </div>

        {/* Search Bar - Editorial layout */}
        <form 
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center flex-1 max-w-sm relative"
          id="header-search-form"
        >
          <input
            type="text"
            placeholder="Search our authentic beauty curation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs bg-[#F4F1EE] rounded-full px-5 py-2.5 pr-10 border-none focus:outline-none focus:ring-1 focus:ring-[#D4AF37] text-[#1A1A1A] placeholder-[#6B6661]/60 font-sans"
          />
          <button 
            type="submit" 
            className="absolute right-3.5 top-2.5 text-[#6B6661] hover:text-[#D4AF37] cursor-pointer transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Action icons - Editorial icons & badges */}
        <div className="flex items-center gap-5">
          {/* Search Button for Mobile */}
          <button
            onClick={() => {
              navigateToPage("shop");
            }}
            className="md:hidden p-1.5 text-[#6B6661] hover:text-[#D4AF37]"
            title="Search Products"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Wishlist Button */}
          <button
            onClick={() => navigateToPage("account")}
            className="relative p-1.5 text-[#6B6661] hover:text-[#D4AF37] cursor-pointer transition-colors"
            title="Wishlist"
            id="header-wishlist-btn"
          >
            <Heart className={`h-5 w-5 ${wishlist.length > 0 ? "fill-rose-500 text-rose-500 stroke-rose-500" : ""}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-white text-[9px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 text-[#6B6661] hover:text-[#D4AF37] cursor-pointer transition-colors"
            title="Bag"
            id="header-cart-btn"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-[9px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full border border-white">
                {totalCartItems}
              </span>
            )}
          </button>

          {/* Account Profile Button */}
          <button
            onClick={() => navigateToPage("account")}
            className={`hidden sm:flex items-center gap-2 p-1.5 px-4 bg-white hover:bg-[#F4F1EE] border border-[#EAE6DF] rounded-full text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer transition-all ${
              activeTab === "account" ? "border-black bg-[#FAF7F2]" : ""
            }`}
            id="header-account-btn"
          >
            <User className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Account</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-[#2D2926] hover:bg-[#F4F1EE] rounded-sm cursor-pointer"
            id="header-mobile-toggle"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Main navigation menu links - Desktop Editorial spacing */}
      <nav className="hidden md:flex border-t border-[#EAE6DF] bg-white justify-center">
        <ul className="flex items-center gap-10 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6661]">
          <li>
            <button
              onClick={() => navigateToPage("home")}
              className={`hover:text-black transition-colors cursor-pointer relative py-1 ${
                activeTab === "home" ? "text-black font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#D4AF37]" : ""
              }`}
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onSelectCategory(null);
                navigateToPage("shop");
              }}
              className={`hover:text-black transition-colors cursor-pointer relative py-1 ${
                activeTab === "shop" ? "text-black font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#D4AF37]" : ""
              }`}
            >
              Shop Catalog
            </button>
          </li>
          <li>
            <button
              onClick={() => navigateToPage("wholesale")}
              className={`hover:text-black transition-colors cursor-pointer relative py-1 ${
                activeTab === "wholesale" ? "text-black font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#D4AF37]" : ""
              }`}
            >
              Wholesale Partner
            </button>
          </li>
          <li>
            <button
              onClick={() => navigateToPage("about")}
              className={`hover:text-black transition-colors cursor-pointer relative py-1 ${
                activeTab === "about" ? "text-black font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#D4AF37]" : ""
              }`}
            >
              About Us
            </button>
          </li>
          <li>
            <button
              onClick={() => navigateToPage("blog")}
              className={`hover:text-black transition-colors cursor-pointer relative py-1 ${
                activeTab === "blog" ? "text-black font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#D4AF37]" : ""
              }`}
            >
              Beauty Blog
            </button>
          </li>
          <li>
            <button
              onClick={() => navigateToPage("contact")}
              className={`hover:text-black transition-colors cursor-pointer relative py-1 ${
                activeTab === "contact" ? "text-black font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#D4AF37]" : ""
              }`}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>

      {/* Mobile drop-down Menu & Search Bar */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#EAE6DF] bg-white shadow-xl px-6 py-6 space-y-6 animate-fadeIn">
          {/* Mobile search */}
          <form onSubmit={handleSearchSubmit} className="flex relative">
            <input
              type="text"
              placeholder="Search authentic cosmetics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-[#F4F1EE] border-none py-3 pl-4 pr-10 rounded-sm text-[#1A1A1A] placeholder-[#6B6661]/60 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
            />
            <button type="submit" className="absolute right-3 top-3 text-[#6B6661]">
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Mobile navigation links */}
          <ul className="flex flex-col gap-4 font-semibold text-xs tracking-widest uppercase text-[#6B6661] divide-y divide-[#EAE6DF]/60">
            <li className="pt-1">
              <button
                onClick={() => navigateToPage("home")}
                className={`w-full text-left py-2 hover:text-black transition-colors ${activeTab === "home" ? "text-black font-bold" : ""}`}
              >
                Home
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => {
                  onSelectCategory(null);
                  navigateToPage("shop");
                }}
                className={`w-full text-left py-2 hover:text-black transition-colors ${activeTab === "shop" ? "text-black font-bold" : ""}`}
              >
                Shop Catalog
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => navigateToPage("wholesale")}
                className={`w-full text-left py-2 hover:text-black transition-colors ${activeTab === "wholesale" ? "text-black font-bold" : ""}`}
              >
                Wholesale Partner
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => navigateToPage("about")}
                className={`w-full text-left py-2 hover:text-black transition-colors ${activeTab === "about" ? "text-black font-bold" : ""}`}
              >
                About Us
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => navigateToPage("blog")}
                className={`w-full text-left py-2 hover:text-black transition-colors ${activeTab === "blog" ? "text-black font-bold" : ""}`}
              >
                Beauty Blog
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => navigateToPage("contact")}
                className={`w-full text-left py-2 hover:text-black transition-colors ${activeTab === "contact" ? "text-black font-bold" : ""}`}
              >
                Contact
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => navigateToPage("account")}
                className={`w-full text-left py-2 hover:text-black transition-colors ${activeTab === "account" ? "text-black font-bold" : ""}`}
              >
                My Account
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
