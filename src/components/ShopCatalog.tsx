import React, { useState } from "react";
import { SlidersHorizontal, Grid, Star, X, Search, RotateCcw, HelpCircle } from "lucide-react";
import { Product } from "../types";
import ProductCard from "./ProductCard";

interface ShopCatalogProps {
  products: Product[];
  categories: { id: string; name: string }[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function ShopCatalog({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  onViewProduct,
  onAddToCart,
  onBuyNow,
  searchQuery,
  onSearchChange
}: ShopCatalogProps) {
  // Filters State
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(60);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [availability, setAvailability] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<string>("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const brands = Array.from(new Set(products.map((p) => p.brand)));

  // Filter & Sort Logic
  const filteredProducts = products
    .filter((prod) => {
      // 1. Category Filter
      if (selectedCategory && prod.category !== selectedCategory) return false;
      // 2. Brand Filter
      if (selectedBrand && prod.brand !== selectedBrand) return false;
      // 3. Search Query Filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = prod.name.toLowerCase().includes(query);
        const matchesBrand = prod.brand.toLowerCase().includes(query);
        const matchesCategory = prod.category.toLowerCase().includes(query);
        const matchesTags = prod.tags.some(t => t.toLowerCase().includes(query));
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesTags) return false;
      }
      // 4. Price Filter
      const discountedPrice = prod.price * (1 - prod.discount / 100);
      if (discountedPrice > maxPrice) return false;
      // 5. Rating Filter
      if (minRating && prod.rating < minRating) return false;
      // 6. Availability Filter
      if (availability) {
        if (availability === "In Stock" && prod.stock === 0) return false;
        if (availability === "Out of Stock" && prod.stock > 0) return false;
        if (availability === "Low Stock" && (prod.stock === 0 || prod.stock > 25)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const priceA = a.price * (1 - a.discount / 100);
      const priceB = b.price * (1 - b.discount / 100);

      switch (sortOption) {
        case "latest":
          // simulate newest first using id string
          return b.id.localeCompare(a.id);
        case "low":
          return priceA - priceB;
        case "high":
          return priceB - priceA;
        case "rated":
          return b.rating - a.rating;
        case "popular":
        default:
          return b.reviewsCount - a.reviewsCount;
      }
    });

  const handleResetFilters = () => {
    onSelectCategory(null);
    setSelectedBrand(null);
    setMaxPrice(60);
    setMinRating(null);
    setAvailability(null);
    setSortOption("popular");
    onSearchChange("");
  };

  const activeFiltersCount = 
    (selectedCategory ? 1 : 0) + 
    (selectedBrand ? 1 : 0) + 
    (searchQuery ? 1 : 0) + 
    (maxPrice < 60 ? 1 : 0) + 
    (minRating ? 1 : 0) + 
    (availability ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-fadeIn">
      {/* HEADER BAR */}
      <div className="border-b border-[#EAE6DF] pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.25em] font-bold block mb-1">
            Cosmetics Curation
          </span>
          <h2 className="text-3xl font-serif font-medium text-[#1A1A1A]">
            {selectedCategory ? `${selectedCategory} Collection` : "Our Master Catalog"}
          </h2>
          <p className="text-xs text-[#6B6661] mt-1">
            Displaying {filteredProducts.length} of {products.length} authentic products.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden flex items-center gap-2 bg-white border border-[#EAE6DF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters ({activeFiltersCount})</span>
          </button>

          {/* Search bar within catalog */}
          <div className="relative flex-1 md:w-56 max-w-xs">
            <input
              type="text"
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] rounded-sm py-2.5 pl-3 pr-8 focus:outline-none focus:border-[#D4AF37]"
            />
            <Search className="absolute right-2.5 top-3 h-3.5 w-3.5 text-[#6B6661]" />
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#6B6661] uppercase tracking-wider font-semibold">Sort:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-white border border-[#EAE6DF] text-xs py-2.5 px-3 rounded-sm focus:outline-none focus:border-[#D4AF37] text-[#1A1A1A] font-semibold"
            >
              <option value="popular">Best Sellers</option>
              <option value="latest">Latest Arrivals</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rated">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* SIDEBAR FILTERS - Desktop */}
        <aside className="hidden md:block md:col-span-3 space-y-8 border-r border-[#EAE6DF] pr-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#EAE6DF]">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#2D2926]">Filter By</span>
            {activeFiltersCount > 0 && (
              <button
                onClick={handleResetFilters}
                className="text-[9px] font-bold uppercase tracking-widest text-[#D4AF37] hover:text-black flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset ({activeFiltersCount})</span>
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]">Categories</h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => onSelectCategory(null)}
                className={`text-xs text-left py-1 hover:text-[#D4AF37] transition-colors cursor-pointer ${
                  selectedCategory === null ? "text-[#D4AF37] font-bold" : "text-[#6B6661]"
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`text-xs text-left py-1 hover:text-[#D4AF37] transition-colors cursor-pointer ${
                    selectedCategory === cat.id ? "text-[#D4AF37] font-bold" : "text-[#6B6661]"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div className="space-y-3 pt-4 border-t border-[#EAE6DF]/60">
            <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]">Brands</h4>
            <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
              <button
                onClick={() => setSelectedBrand(null)}
                className={`text-xs text-left py-1 hover:text-[#D4AF37] transition-colors cursor-pointer ${
                  selectedBrand === null ? "text-[#D4AF37] font-bold" : "text-[#6B6661]"
                }`}
              >
                All Brands
              </button>
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBrand(b)}
                  className={`text-xs text-left py-1 hover:text-[#D4AF37] transition-colors cursor-pointer ${
                    selectedBrand === b ? "text-[#D4AF37] font-bold" : "text-[#6B6661]"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3 pt-4 border-t border-[#EAE6DF]/60">
            <div className="flex justify-between items-baseline">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]">Max Price</h4>
              <span className="text-xs font-mono font-bold text-[#1A1A1A]">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="1"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[9px] font-mono text-[#6B6661]">
              <span>$5</span>
              <span>$60</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-3 pt-4 border-t border-[#EAE6DF]/60">
            <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]">Rating</h4>
            <div className="space-y-2">
              {[4.8, 4.6, 4.5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setMinRating(minRating === rating ? null : rating)}
                  className={`flex items-center gap-2 text-xs w-full text-left py-1 transition-colors hover:text-[#D4AF37] cursor-pointer ${
                    minRating === rating ? "text-[#D4AF37] font-bold" : "text-[#6B6661]"
                  }`}
                >
                  <Star className={`h-3 w-3 fill-[#D4AF37] ${minRating === rating ? "text-[#D4AF37]" : "text-[#EAE6DF]"}`} />
                  <span>{rating}+ Star Rating</span>
                </button>
              ))}
            </div>
          </div>

          {/* Availability Filter */}
          <div className="space-y-3 pt-4 border-t border-[#EAE6DF]/60">
            <h4 className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]">Stock Status</h4>
            <div className="flex flex-col gap-2">
              {["All Items", "In Stock", "Low Stock"].map((status) => {
                const val = status === "All Items" ? null : status;
                return (
                  <button
                    key={status}
                    onClick={() => setAvailability(val)}
                    className={`text-xs text-left py-1 hover:text-[#D4AF37] transition-colors cursor-pointer ${
                      availability === val ? "text-[#D4AF37] font-bold" : "text-[#6B6661]"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* PRODUCTS GRID */}
        <div className="col-span-1 md:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#EAE6DF] p-12 text-center max-w-md mx-auto my-12">
              <HelpCircle className="h-10 w-10 text-[#6B6661] mx-auto mb-4" />
              <h3 className="text-lg font-serif font-medium mb-2">No Products Match Criteria</h3>
              <p className="text-xs text-[#6B6661] leading-relaxed mb-6">
                Try loosening your filters, adjusting the maximum budget slider, or searching for general brand names instead.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-black hover:bg-[#D4AF37] text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onViewDetails={onViewProduct}
                  onAddToCart={onAddToCart}
                  onBuyNow={onBuyNow}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE FILTERS SIDEBAR DRAWER */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end animate-fadeIn">
          <div className="bg-white w-80 h-full p-6 overflow-y-auto space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-[#EAE6DF]">
                <h3 className="text-xs font-bold uppercase tracking-widest text-black">Filter Catalog</h3>
                <button onClick={() => setMobileFiltersOpen(false)} className="text-[#6B6661] hover:text-black">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Reset inside mobile */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={() => {
                    handleResetFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="w-full py-2 bg-gray-50 border border-[#EAE6DF] text-[10px] font-bold uppercase tracking-widest text-[#2D2926] text-center"
                >
                  Clear Filters ({activeFiltersCount})
                </button>
              )}

              {/* Mobile Category */}
              <div className="space-y-2">
                <h4 className="text-[9px] uppercase tracking-wider font-bold text-black">Categories</h4>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => { onSelectCategory(null); setMobileFiltersOpen(false); }}
                    className={`text-[10px] p-2 text-center border uppercase rounded-sm ${
                      selectedCategory === null ? "bg-[#FAF7F2] border-black text-black font-bold" : "bg-white border-[#EAE6DF]"
                    }`}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { onSelectCategory(cat.id); setMobileFiltersOpen(false); }}
                      className={`text-[10px] p-2 text-center border uppercase truncate rounded-sm ${
                        selectedCategory === cat.id ? "bg-[#FAF7F2] border-black text-[#D4AF37] font-bold" : "bg-white border-[#EAE6DF]"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Brand */}
              <div className="space-y-2">
                <h4 className="text-[9px] uppercase tracking-wider font-bold text-black">Brands</h4>
                <div className="grid grid-cols-2 gap-1.5 max-h-32 overflow-y-auto">
                  <button
                    onClick={() => { setSelectedBrand(null); setMobileFiltersOpen(false); }}
                    className={`text-[10px] p-2 border uppercase rounded-sm text-center ${
                      selectedBrand === null ? "bg-[#FAF7F2] border-black text-black font-bold" : "bg-white border-[#EAE6DF]"
                    }`}
                  >
                    All
                  </button>
                  {brands.map((b) => (
                    <button
                      key={b}
                      onClick={() => { setSelectedBrand(b); setMobileFiltersOpen(false); }}
                      className={`text-[10px] p-2 border uppercase truncate rounded-sm text-center ${
                        selectedBrand === b ? "bg-[#FAF7F2] border-black text-[#D4AF37] font-bold" : "bg-white border-[#EAE6DF]"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Price */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-[9px] uppercase tracking-wider font-bold text-black">Max Price</h4>
                  <span className="text-xs font-mono font-bold">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="1"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#D4AF37]"
                />
              </div>
            </div>

            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full bg-black text-white py-3 text-xs font-bold uppercase tracking-widest text-center"
            >
              Apply Filters ({filteredProducts.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
