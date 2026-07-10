import React, { useState } from "react";
import { X, Trash2, ShoppingBag, Tag, Percent, Truck, HelpCircle, Award } from "lucide-react";
import { CartItem, Product } from "../types";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  appliedCoupon: string | null;
  onApplyCoupon: (coupon: string | null) => void;
  loyaltyPoints: number;
  onRedeemPoints: (points: number, discountAmount: number) => void;
  redeemedPointsDiscount: number;
  onCheckout: () => void;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  appliedCoupon,
  onApplyCoupon,
  loyaltyPoints,
  onRedeemPoints,
  redeemedPointsDiscount,
  onCheckout
}: CartSidebarProps) {
  const [couponInput, setCouponInput] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "priority">("standard");
  const [calculatedShipping, setCalculatedShipping] = useState<number | null>(null);

  if (!isOpen) return null;

  // Calculators
  const retailSubtotal = cart.reduce((sum, item) => {
    const activePrice = item.isWholesalePriceApplied ? item.product.wholesalePrice : (item.product.price * (1 - item.product.discount / 100));
    return sum + (activePrice * item.quantity);
  }, 0);

  // Coupon Discounts
  let couponDiscount = 0;
  if (appliedCoupon === "ANNGYS10") {
    couponDiscount = retailSubtotal * 0.10; // 10% off
  } else if (appliedCoupon === "ANNGYSBULK" && retailSubtotal > 500) {
    couponDiscount = retailSubtotal * 0.15; // 15% off bulk
  }

  // Shipping cost logic
  let shippingCost = 0;
  if (calculatedShipping !== null) {
    shippingCost = calculatedShipping;
  } else {
    // default standard is $5.99, free over $100
    shippingCost = retailSubtotal >= 100 ? 0 : (shippingMethod === "priority" ? 14.99 : 5.99);
  }

  const finalTotal = Math.max(0, retailSubtotal - couponDiscount - redeemedPointsDiscount + shippingCost);

  const handleApplyCouponCode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponInput.trim().toUpperCase();
    if (clean === "ANNGYS10") {
      onApplyCoupon("ANNGYS10");
      setCouponInput("");
    } else if (clean === "ANNGYSBULK") {
      if (retailSubtotal >= 500) {
        onApplyCoupon("ANNGYSBULK");
        setCouponInput("");
      } else {
        alert("The coupon 'ANNGYSBULK' is only applicable for orders over $500.");
      }
    } else if (clean === "FREESHIP") {
      onApplyCoupon("FREESHIP");
      setCalculatedShipping(0);
      setCouponInput("");
    } else {
      alert("Invalid coupon code. Try 'ANNGYS10' or 'FREESHIP'.");
    }
  };

  const handleCalculateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipCode.trim()) return;
    
    // Simulate lookup
    if (retailSubtotal >= 100) {
      setCalculatedShipping(0); // Free delivery thresholds
    } else {
      const code = parseInt(zipCode) || 10000;
      const cost = code % 2 === 0 ? 4.50 : 6.99;
      setCalculatedShipping(shippingMethod === "priority" ? cost + 10 : cost);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      {/* Side drawer card */}
      <div 
        className="bg-[#FCFBF8] w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-[#EAE6DF]"
        id="cart-drawer-panel"
      >
        {/* Header */}
        <div className="p-5 border-b border-[#EAE6DF] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
            <h3 className="text-sm font-serif font-semibold uppercase tracking-wider text-black">
              Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-[#6B6661] hover:text-black transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart items list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-12 h-12 bg-[#FAF7F2] border border-[#EAE6DF] flex items-center justify-center rounded-full mx-auto">
                <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase text-[#1A1A1A]">Your bag is empty</h4>
                <p className="text-[11px] text-[#6B6661] mt-1 max-w-[200px] mx-auto">
                  Add some 100% authentic cosmetics from our catalog to get started.
                </p>
              </div>
              <button
                onClick={onClose}
                className="inline-block bg-black text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors cursor-pointer"
              >
                Continue Curation
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const activePrice = item.isWholesalePriceApplied 
                ? item.product.wholesalePrice 
                : (item.product.price * (1 - item.product.discount / 100));

              return (
                <div 
                  key={item.product.id} 
                  className="flex gap-4 p-3 bg-white border border-[#EAE6DF] relative group"
                >
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="absolute top-3 right-3 text-[#6B6661] hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    title="Remove Item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <div className="w-16 h-16 bg-[#FAF7F2] flex-shrink-0 overflow-hidden border border-[#EAE6DF]/40">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[8px] font-bold uppercase tracking-widest text-[#D4AF37]">
                        {item.product.brand}
                      </span>
                      <h4 className="text-xs font-serif font-medium text-[#1A1A1A] line-clamp-1 pr-6">
                        {item.product.name}
                      </h4>
                      {item.isWholesalePriceApplied && (
                        <span className="inline-block bg-neutral-900 text-[#D4AF37] text-[7px] font-black uppercase tracking-widest px-1.5 py-0.5 mt-0.5">
                          Bulk Price Applied
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Qty adjustments */}
                      <div className="flex items-center border border-[#EAE6DF] bg-[#FAF7F2] text-[10px]">
                        <button
                          onClick={() => onUpdateQty(item.product.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 hover:bg-[#EAE6DF] text-[#6B6661] font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 font-mono font-bold text-black">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.product.id, Math.min(item.product.stock, item.quantity + 1))}
                          className="px-2 py-0.5 hover:bg-[#EAE6DF] text-[#6B6661] font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Item Total */}
                      <span className="text-xs font-bold font-mono text-black">
                        ${(activePrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer, Calculators, Loyalty Points, Coupon */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#EAE6DF] bg-white space-y-4">
            
            {/* LOYALTY POINTS INTERACTION */}
            {loyaltyPoints > 100 && redeemedPointsDiscount === 0 && (
              <div className="p-3 bg-[#FAF7F2] border border-[#D4AF37]/30 rounded-sm flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Award className="h-4.5 w-4.5 text-[#D4AF37]" />
                  <div>
                    <div className="text-[10px] font-bold uppercase text-black">Redeem Loyalty Rewards</div>
                    <div className="text-[8px] text-[#6B6661] uppercase font-semibold">Balance: {loyaltyPoints} pts</div>
                  </div>
                </div>
                <button
                  onClick={() => onRedeemPoints(100, 10.00)}
                  className="bg-black hover:bg-[#D4AF37] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 transition-colors cursor-pointer"
                >
                  Use 100 pts (-$10)
                </button>
              </div>
            )}

            {redeemedPointsDiscount > 0 && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-sm flex items-center justify-between text-emerald-800">
                <span className="text-[9px] font-bold uppercase tracking-wider">Loyalty Discount Activated</span>
                <span className="text-xs font-bold font-mono">-$10.00</span>
              </div>
            )}

            {/* SHIPPING CALCULATOR */}
            <details className="group text-xs border-b border-[#EAE6DF]/50 pb-2.5">
              <summary className="font-bold uppercase tracking-widest text-black flex justify-between items-center cursor-pointer list-none text-[9px]">
                <span className="flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Shipping Calculator
                </span>
                <span>+</span>
              </summary>
              <form onSubmit={handleCalculateShipping} className="mt-3 grid grid-cols-3 gap-2">
                <input
                  type="text"
                  maxLength={5}
                  placeholder="Zip Code"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="col-span-2 bg-[#F4F1EE] border-none text-[10px] px-3 py-2 rounded-sm text-black"
                />
                <button
                  type="submit"
                  className="bg-black text-white text-[9px] font-bold uppercase tracking-widest rounded-sm"
                >
                  Calc
                </button>
              </form>
            </details>

            {/* COUPON INPUT */}
            <form onSubmit={handleApplyCouponCode} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Enter Promo Code (e.g. ANNGYS10)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#EAE6DF] text-[10px] uppercase font-mono tracking-wider px-3 py-2.5 rounded-sm focus:outline-none"
                />
                <Tag className="absolute right-3 top-3 h-3 w-3 text-[#6B6661]" />
              </div>
              <button
                type="submit"
                className="bg-black hover:bg-[#D4AF37] text-white text-[9px] font-bold uppercase tracking-widest px-4 transition-colors cursor-pointer"
              >
                Apply
              </button>
            </form>

            {/* Price lines */}
            <div className="space-y-1.5 text-xs text-[#6B6661] border-t border-[#EAE6DF]/60 pt-3">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono text-[#1A1A1A] font-bold">${retailSubtotal.toFixed(2)}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span className="flex items-center gap-1">
                    <Percent className="h-3 w-3" />
                    Coupon Discount ({appliedCoupon}):
                  </span>
                  <span className="font-mono font-bold">-${couponDiscount.toFixed(2)}</span>
                </div>
              )}

              {redeemedPointsDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Loyalty Redemption Discount:</span>
                  <span className="font-mono font-bold">-${redeemedPointsDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Shipping:</span>
                <span className="font-mono text-[#1A1A1A]">
                  {shippingCost === 0 ? "Free Shipping" : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between text-sm text-[#1A1A1A] font-bold border-t border-[#EAE6DF]/60 pt-2">
                <span>Total:</span>
                <span className="font-mono text-lg text-black font-black">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Check out CTA */}
            <button
              onClick={onCheckout}
              className="w-full bg-black hover:bg-[#D4AF37] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer text-center"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
