import React, { useState } from "react";
import { Star, ShoppingBag, Send, Check, Play, Heart, RefreshCw, ZoomIn, MessageSquare } from "lucide-react";
import { Product, CartItem } from "../types";

interface ProductDetailsProps {
  product: Product;
  allProducts: Product[];
  onAddToCart: (product: Product, quantity: number, customPrice?: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
  onViewProduct: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductDetails({
  product,
  allProducts,
  onAddToCart,
  onBuyNow,
  onViewProduct,
  onAddToWishlist,
  isWishlisted
}: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  const discountedPrice = product.price * (1 - product.discount / 100);

  // Frequently Bought Together Upsell Selection
  const bundleProduct = allProducts.find(
    p => p.id !== product.id && p.category === product.category && p.stock > 0
  ) || allProducts.find(p => p.id !== product.id && p.stock > 0);

  const bundleDiscount = 0.10; // 10% off the bundle
  const bundleSum = bundleProduct ? (discountedPrice + (bundleProduct.price * (1 - bundleProduct.discount / 100))) : 0;
  const bundlePrice = bundleSum * (1 - bundleDiscount);

  // Related products
  const relatedProducts = allProducts
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddBundleToCart = () => {
    if (!bundleProduct) return;
    // Add primary product
    onAddToCart(product, 1, discountedPrice * (1 - bundleDiscount));
    // Add bundled product
    onAddToCart(bundleProduct, 1, (bundleProduct.price * (1 - bundleProduct.discount / 100)) * (1 - bundleDiscount));
    alert("Bundle added successfully! Double 10% coupon savings applied.");
  };

  // WhatsApp link preparation
  const whatsAppLink = `https://wa.me/1234567891?text=Hello%20Anngys%20Cosmetics!%20I%20would%20like%20to%20order%20the%20following%20product:%0A%0A-%20Product:%20${encodeURIComponent(product.name)}%0A-%20Brand:%20${encodeURIComponent(product.brand)}%0A-%20Quantity:%20${quantity}%0A-%20Type:%20Retail%20Purchase%0A%0APlease%20let%20me%20know%20how%20to%20proceed%20with%20payment!%20Thank%20you.`;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-fadeIn space-y-16">
      {/* MAIN LAYOUT GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Large Gallery & Zoom Stage */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative bg-[#FAF7F2] border border-[#EAE6DF] aspect-square overflow-hidden">
            {/* Main Stage Image / Video */}
            {isPlayingVideo && product.videoUrl ? (
              <div className="w-full h-full relative bg-black flex items-center justify-center">
                <video 
                  src={product.videoUrl} 
                  controls 
                  autoPlay 
                  className="w-full h-full max-h-full"
                />
                <button
                  onClick={() => setIsPlayingVideo(false)}
                  className="absolute top-4 right-4 bg-[#D4AF37] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1"
                >
                  Close Video
                </button>
              </div>
            ) : (
              <div 
                className="w-full h-full relative overflow-hidden cursor-zoom-in"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleMouseMove}
              >
                <img 
                  src={product.gallery[activeImageIndex] || product.image} 
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-100 ${
                    isZoomed ? "scale-220 origin-center" : ""
                  }`}
                  style={isZoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : undefined}
                />

                {/* Video play trigger button if exists */}
                {product.videoUrl && !isZoomed && (
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="absolute bottom-4 left-4 bg-black/80 hover:bg-[#D4AF37] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-sm flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Watch Video Guide</span>
                  </button>
                )}

                {!isZoomed && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs p-1.5 border border-[#EAE6DF] text-[#6B6661] text-[9px] uppercase tracking-widest font-bold flex items-center gap-1">
                    <ZoomIn className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Hover to zoom</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Thumbnails list */}
          <div className="flex gap-2.5 overflow-x-auto pb-2">
            {product.gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveImageIndex(idx);
                  setIsPlayingVideo(false);
                }}
                className={`w-16 h-16 bg-white border cursor-pointer flex-shrink-0 relative overflow-hidden ${
                  activeImageIndex === idx && !isPlayingVideo ? "border-[#D4AF37]" : "border-[#EAE6DF]"
                }`}
              >
                <img src={img} alt={`${product.name} Thumb ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Details & Purchasing */}
        <div className="lg:col-span-6 space-y-6">
          {/* Brand header */}
          <div>
            <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.25em] font-bold block mb-1">
              {product.brand} Collection
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#1A1A1A] leading-tight">
              {product.name}
            </h1>

            {/* Stars & Reviews */}
            <div className="flex items-center gap-2 mt-3 pb-4 border-b border-[#EAE6DF]">
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? "fill-current" : "text-[#EAE6DF]"}`} />
                ))}
              </div>
              <span className="text-xs font-mono font-bold text-[#1A1A1A]">
                {product.rating} ({product.reviewsCount} Reviews)
              </span>
              <span className="text-xs text-[#6B6661]">|</span>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                product.stock > 0 ? "text-emerald-600" : "text-rose-600"
              }`}>
                {product.stock > 0 ? `In Stock (${product.stock} units)` : "Out of Stock"}
              </span>
            </div>
          </div>

          {/* Pricing Module */}
          <div className="bg-[#FAF7F2] border border-[#EAE6DF] p-5 space-y-3">
            <div className="flex items-baseline gap-3">
              <span className="text-xs text-[#6B6661] uppercase tracking-wider font-semibold">Retail Price:</span>
              <span className="text-2xl font-bold text-[#1A1A1A] font-mono">${discountedPrice.toFixed(2)}</span>
              {product.discount > 0 && (
                <span className="text-sm text-[#6B6661] line-through font-mono">${product.price.toFixed(2)}</span>
              )}
            </div>

            <div className="pt-2 border-t border-[#EAE6DF]/60 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[#D4AF37] uppercase tracking-wider font-bold">Wholesale Price:</span>
                <span className="text-base font-bold text-black font-mono">${product.wholesalePrice.toFixed(2)}</span>
              </div>
              <span className="text-[9px] uppercase tracking-wider text-[#6B6661] font-semibold">
                * Available on bulk partner sheets
              </span>
            </div>
          </div>

          {/* Description Excerpt */}
          <p className="text-xs text-[#6B6661] leading-relaxed">
            {product.description}
          </p>

          {/* Quantity selector and Cart injections */}
          <div className="space-y-4 pt-4 border-t border-[#EAE6DF]/60">
            {product.stock > 0 ? (
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]">Qty:</span>
                <div className="flex items-center bg-white border border-[#EAE6DF]">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="p-2.5 px-3.5 hover:bg-[#F4F1EE] text-[#6B6661]"
                  >
                    -
                  </button>
                  <span className="px-4 font-mono font-bold text-xs text-black">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    className="p-2.5 px-3.5 hover:bg-[#F4F1EE] text-[#6B6661]"
                  >
                    +
                  </button>
                </div>

                {/* Wishlist toggle */}
                <button
                  onClick={() => onAddToWishlist(product)}
                  className={`p-3.5 border cursor-pointer transition-colors rounded-sm ${
                    isWishlisted 
                      ? "bg-rose-50 border-rose-200 text-rose-500" 
                      : "bg-white border-[#EAE6DF] hover:border-rose-300 text-[#6B6661] hover:text-rose-500"
                  }`}
                  title="Add to Wishlist"
                >
                  <Heart className={`h-4.5 w-4.5 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </div>
            ) : null}

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => onAddToCart(product, quantity)}
                disabled={product.stock === 0}
                className={`py-4 text-xs font-bold uppercase tracking-[0.15em] border text-center transition-colors cursor-pointer ${
                  product.stock === 0
                    ? "bg-gray-100 border-[#EAE6DF] text-gray-400 cursor-not-allowed"
                    : "bg-white border-black text-black hover:bg-black hover:text-white"
                }`}
              >
                Add to Shopping Bag
              </button>
              <button
                onClick={() => {
                  if (product.stock > 0) {
                    onBuyNow(product, quantity);
                  }
                }}
                disabled={product.stock === 0}
                className={`py-4 text-xs font-bold uppercase tracking-[0.15em] text-center transition-colors cursor-pointer ${
                  product.stock === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-black text-white hover:bg-[#D4AF37]"
                }`}
              >
                Buy It Now
              </button>
            </div>

            {/* WhatsApp Direct Order Button - Extremely Converting */}
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-emerald-600 text-white py-3.5 text-xs font-bold uppercase tracking-[0.15em] transition-colors rounded-sm cursor-pointer shadow-sm"
            >
              <MessageSquare className="h-4 w-4 fill-current" />
              <span>Instant WhatsApp Order Checkout</span>
            </a>
          </div>

          {/* COLLAPSIBLE ACCORDION DETAILED INFORMATION */}
          <div className="border-t border-[#EAE6DF] pt-6 space-y-4 font-sans text-xs">
            {/* Ingredients */}
            <details className="group border-b border-[#EAE6DF]/60 pb-3" open>
              <summary className="font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer list-none flex justify-between items-center">
                <span>Certified Ingredients</span>
                <span className="text-lg text-[#6B6661] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-[#6B6661] mt-2 leading-relaxed whitespace-pre-line font-light">
                {product.ingredients}
              </p>
            </details>

            {/* Benefits */}
            <details className="group border-b border-[#EAE6DF]/60 pb-3">
              <summary className="font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer list-none flex justify-between items-center">
                <span>Core Scientific Benefits</span>
                <span className="text-lg text-[#6B6661] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <ul className="mt-3 space-y-2 text-[#6B6661] font-light">
                {product.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </details>

            {/* How to Use */}
            <details className="group border-b border-[#EAE6DF]/60 pb-3">
              <summary className="font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer list-none flex justify-between items-center">
                <span>Application Instructions</span>
                <span className="text-lg text-[#6B6661] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-[#6B6661] mt-2 leading-relaxed whitespace-pre-line font-light">
                {product.howToUse}
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* FREQUENTLY BOUGHT TOGETHER UPSELL CONTAINER */}
      {bundleProduct && (
        <section className="bg-[#FAF7F2] border border-[#D4AF37]/40 p-6 sm:p-8">
          <div className="mb-6">
            <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] block mb-1">Bundle & Save 10% Extra</span>
            <h3 className="text-xl font-serif font-medium text-[#2D2926]">Frequently Bought Together</h3>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Product 1 */}
              <div className="flex items-center gap-3 bg-white p-3 border border-[#EAE6DF] max-w-xs rounded-sm">
                <img src={product.image} alt={product.name} className="w-12 h-12 object-cover" />
                <div>
                  <h4 className="text-[11px] font-bold text-black truncate max-w-[140px]">{product.name}</h4>
                  <span className="text-xs font-mono text-[#6B6661]">${discountedPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="text-xl font-serif text-[#6B6661] font-bold">+</div>

              {/* Product 2 */}
              <div className="flex items-center gap-3 bg-white p-3 border border-[#EAE6DF] max-w-xs rounded-sm">
                <img src={bundleProduct.image} alt={bundleProduct.name} className="w-12 h-12 object-cover" />
                <div>
                  <h4 className="text-[11px] font-bold text-black truncate max-w-[140px]">{bundleProduct.name}</h4>
                  <span className="text-xs font-mono text-[#6B6661]">${(bundleProduct.price * (1 - bundleProduct.discount / 100)).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Price block & CTA */}
            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#EAE6DF]">
              <div className="text-center sm:text-right">
                <div className="text-[10px] uppercase tracking-wider text-[#6B6661]">Total Bundle Price:</div>
                <div className="flex items-baseline gap-2 justify-center sm:justify-end">
                  <span className="text-xl font-bold font-mono text-[#1A1A1A]">${bundlePrice.toFixed(2)}</span>
                  <span className="text-xs text-[#6B6661] line-through font-mono">${bundleSum.toFixed(2)}</span>
                </div>
                <span className="text-[8px] uppercase text-emerald-600 font-bold tracking-widest mt-0.5 block">You Save ${(bundleSum - bundlePrice).toFixed(2)}</span>
              </div>
              <button
                onClick={handleAddBundleToCart}
                className="w-full sm:w-auto bg-black hover:bg-[#D4AF37] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer text-center"
              >
                Add Both to Bag (Save 10%)
              </button>
            </div>
          </div>
        </section>
      )}

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section>
          <div className="border-b border-[#EAE6DF] pb-4 mb-8 flex justify-between items-end">
            <h3 className="text-xl font-serif font-medium text-[#1A1A1A]">Related Curation Items</h3>
            <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">100% Authentic Matching</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(p => (
              <div 
                key={p.id}
                onClick={() => onViewProduct(p)}
                className="group cursor-pointer border border-[#EAE6DF] bg-white p-4 flex gap-4 hover:border-[#D4AF37] transition-all"
              >
                <div className="w-20 h-20 bg-[#F4F1EE] overflow-hidden flex-shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-103 transition-transform" />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[8px] font-bold uppercase tracking-widest text-[#D4AF37]">{p.brand}</span>
                    <h4 className="text-xs font-serif font-medium text-[#1A1A1A] line-clamp-2 mt-0.5 group-hover:text-[#D4AF37]">{p.name}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-black">${p.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
