import React from "react";
import { Star, ShoppingBag, Eye } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onBuyNow: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
  onAddToCart,
  onBuyNow
}: ProductCardProps) {
  const discountedPrice = product.price * (1 - product.discount / 100);

  return (
    <div 
      className="group bg-white border border-[#EAE6DF] hover:border-[#D4AF37] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
      id={`product-card-${product.id}`}
    >
      {/* Discount Ribbon */}
      {product.discount > 0 && (
        <span className="absolute top-3 left-3 bg-[#D4AF37] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 z-10">
          -{product.discount}% Off
        </span>
      )}

      {/* Stock Status */}
      {product.stock === 0 && (
        <span className="absolute top-3 right-3 bg-black text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 z-10">
          Sold Out
        </span>
      )}

      {/* Product Image & Hover Action Overlay */}
      <div 
        className="aspect-square w-full bg-[#FCFBF8] relative overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#2D2926]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="w-10 h-10 bg-white hover:bg-[#FAF7F2] rounded-full flex items-center justify-center shadow-md text-[#1A1A1A] transition-colors"
            title="Quick View"
          >
            <Eye className="h-4.5 w-4.5" />
          </button>
          {product.stock > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="w-10 h-10 bg-black hover:bg-[#D4AF37] rounded-full flex items-center justify-center shadow-md text-white transition-colors"
              title="Add to Bag"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
            </button>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#D4AF37]">
              {product.brand}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-[#6B6661]">
              {product.category}
            </span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onViewDetails(product)}
            className="text-sm font-serif font-medium text-[#1A1A1A] line-clamp-2 hover:text-[#D4AF37] transition-colors cursor-pointer mb-2"
          >
            {product.name}
          </h3>

          {/* Star Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-current" : "text-[#EAE6DF]"}`} 
                />
              ))}
            </div>
            <span className="text-[10px] text-[#6B6661] font-medium font-mono">
              ({product.reviewsCount})
            </span>
          </div>
        </div>

        {/* Price & CTA Buttons */}
        <div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-sm font-bold text-[#1A1A1A] font-mono">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discount > 0 && (
              <span className="text-xs text-[#6B6661] line-through font-mono">
                ${product.price.toFixed(2)}
              </span>
            )}
            <span className="text-[9px] text-[#6B6661]/70 font-semibold tracking-wider ml-auto uppercase">
              Wholesale: <span className="text-black font-bold">${product.wholesalePrice.toFixed(2)}</span>
            </span>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#EAE6DF]/60">
            <button
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
              className={`py-2 text-[9px] font-bold uppercase tracking-wider text-center border cursor-pointer transition-colors ${
                product.stock === 0
                  ? "bg-gray-100 border-[#EAE6DF] text-gray-400 cursor-not-allowed"
                  : "bg-white border-[#2D2926] text-[#2D2926] hover:bg-black hover:text-white"
              }`}
            >
              Add to Bag
            </button>
            <button
              onClick={() => {
                if (product.stock > 0) {
                  onBuyNow(product);
                }
              }}
              disabled={product.stock === 0}
              className={`py-2 text-[9px] font-bold uppercase tracking-wider text-center cursor-pointer transition-colors ${
                product.stock === 0
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:bg-[#D4AF37]"
              }`}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
