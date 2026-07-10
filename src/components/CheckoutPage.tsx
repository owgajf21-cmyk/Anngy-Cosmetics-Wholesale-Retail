import React, { useState } from "react";
import { CreditCard, ShieldCheck, Ticket, Calendar, DollarSign, Send, ArrowLeft, Check, Award } from "lucide-react";
import { CartItem, Order, UserProfile } from "../types";

interface CheckoutPageProps {
  cart: CartItem[];
  userProfile: UserProfile;
  appliedCoupon: string | null;
  redeemedPointsDiscount: number;
  onPlaceOrder: (newOrder: Order, loyaltyPointsAwarded: number) => void;
  onNavigate: (tab: string) => void;
}

export default function CheckoutPage({
  cart,
  userProfile,
  appliedCoupon,
  redeemedPointsDiscount,
  onPlaceOrder,
  onNavigate
}: CheckoutPageProps) {
  const [formData, setFormData] = useState({
    name: userProfile.name,
    email: userProfile.email,
    phone: userProfile.phone || "",
    address: userProfile.address || "",
    city: userProfile.city || "",
    postalCode: userProfile.postalCode || "",
    paymentMethod: "card",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [pointsEarned, setPointsEarned] = useState(0);

  // Math
  const subtotal = cart.reduce((sum, item) => {
    const activePrice = item.isWholesalePriceApplied ? item.product.wholesalePrice : (item.product.price * (1 - item.product.discount / 100));
    return sum + (activePrice * item.quantity);
  }, 0);

  let couponDiscount = 0;
  if (appliedCoupon === "ANNGYS10") {
    couponDiscount = subtotal * 0.10;
  } else if (appliedCoupon === "ANNGYSBULK" && subtotal > 500) {
    couponDiscount = subtotal * 0.15;
  }

  const shippingCost = subtotal >= 100 ? 0 : 5.99;
  const finalTotal = Math.max(0, subtotal - couponDiscount - redeemedPointsDiscount + shippingCost);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.address || !formData.phone) {
      alert("Please complete shipping fields.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      // Award points equal to 10% of total
      const pointsAwarded = Math.round(finalTotal);
      setPointsEarned(pointsAwarded);

      const newOrder: Order = {
        id: "ORD-" + Math.floor(Math.random() * 90000 + 10000),
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        totalAmount: finalTotal,
        status: "Processing",
        items: cart.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          pricePaid: item.isWholesalePriceApplied ? item.product.wholesalePrice : (item.product.price * (1 - item.product.discount / 100)),
          image: item.product.image
        })),
        paymentMethod: formData.paymentMethod,
        trackingNumber: "TRK-" + Math.floor(Math.random() * 8000000 + 1000000)
      };

      setPlacedOrder(newOrder);
      onPlaceOrder(newOrder, pointsAwarded);
    }, 1500);
  };

  if (placedOrder) {
    return (
      <div className="max-w-xl mx-auto my-12 p-8 bg-white border-2 border-[#D4AF37] shadow-xl text-center animate-fadeIn">
        <div className="w-16 h-16 bg-[#FAF7F2] rounded-full border border-[#D4AF37] flex items-center justify-center mx-auto mb-6">
          <Check className="h-8 w-8 text-[#D4AF37]" />
        </div>
        <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.25em] block mb-2">Order Confirmed</span>
        <h3 className="text-3xl font-serif font-medium mb-4">Exquisite Choice!</h3>
        <p className="text-xs text-[#6B6661] leading-relaxed mb-6">
          Your payment has cleared. We are preparing your authentic cosmetics shipment. Your order ID is **#{placedOrder.id}**. Tracking numbers and digital receipt PDF files have been sent.
        </p>

        {/* Loyalty Points Gained banner */}
        <div className="bg-[#FAF7F2] border border-[#D4AF37]/35 p-4 rounded-sm flex items-center justify-between text-left max-w-sm mx-auto mb-6">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#D4AF37]" />
            <div>
              <div className="text-[10px] font-bold uppercase text-black">Loyalty Rewards Earned</div>
              <p className="text-[8px] text-[#6B6661] uppercase mt-0.5">Credited to your profile vault</p>
            </div>
          </div>
          <span className="text-sm font-mono font-bold text-black">+{pointsEarned} pts</span>
        </div>

        <div className="bg-gray-50 p-4 rounded-sm text-left font-mono text-[11px] text-[#2D2926] space-y-1.5 mb-8 border border-[#EAE6DF]">
          <div><span className="font-bold text-[#6B6661]">Tracking Number:</span> {placedOrder.trackingNumber}</div>
          <div><span className="font-bold text-[#6B6661]">Destination:</span> {formData.address}, {formData.city}</div>
          <div><span className="font-bold text-[#6B6661]">Payment Mode:</span> {formData.paymentMethod.toUpperCase()}</div>
          <div><span className="font-bold text-[#6B6661]">Paid Sum:</span> <span className="font-bold text-black">${placedOrder.totalAmount.toFixed(2)}</span></div>
        </div>

        <button
          onClick={() => {
            onNavigate("account");
            setPlacedOrder(null);
          }}
          className="bg-black text-white hover:bg-[#D4AF37] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
        >
          Check Order Status
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-fadeIn">
      
      {/* Return button */}
      <button
        onClick={() => onNavigate("shop")}
        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6B6661] hover:text-black mb-8 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Shopping Bag</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Checkout fields */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="text-2xl font-serif text-[#1A1A1A]">Secure Checkout</h2>
            <p className="text-xs text-[#6B6661] mt-1">Provide your delivery and payment credentials to finalize the purchase.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Delivery fields */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#2D2926] border-b border-[#EAE6DF] pb-2">
                1. Delivery Credentials
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 555-019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1">Shipping Destination Address *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 104 Prestige Way Apt 4"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1">Postal / Zip Code *</label>
                  <input
                    type="text"
                    required
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                  />
                </div>
              </div>
            </div>

            {/* Payment selections */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#2D2926] border-b border-[#EAE6DF] pb-2">
                2. Secure Payment Gateway
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: "card" })}
                  className={`p-3 text-center border rounded-sm text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    formData.paymentMethod === "card"
                      ? "bg-black text-white border-black"
                      : "bg-[#FAF7F2] text-[#6B6661] border-[#EAE6DF] hover:border-black"
                  }`}
                >
                  Credit Card
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: "wire" })}
                  className={`p-3 text-center border rounded-sm text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    formData.paymentMethod === "wire"
                      ? "bg-black text-white border-black"
                      : "bg-[#FAF7F2] text-[#6B6661] border-[#EAE6DF] hover:border-black"
                  }`}
                >
                  Bank Wire
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: "paystack" })}
                  className={`p-3 text-center border rounded-sm text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    formData.paymentMethod === "paystack"
                      ? "bg-black text-white border-black"
                      : "bg-[#FAF7F2] text-[#6B6661] border-[#EAE6DF] hover:border-black"
                  }`}
                >
                  Paystack/PayPal
                </button>
              </div>

              {formData.paymentMethod === "card" && (
                <div className="p-4 bg-[#FAF7F2] border border-[#EAE6DF] space-y-3.5 rounded-sm">
                  <div>
                    <label className="block text-[8px] uppercase font-bold text-[#6B6661] mb-1">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full text-xs bg-white border border-[#EAE6DF] px-3.5 py-2.5 pl-9 rounded-sm text-black font-mono"
                      />
                      <CreditCard className="absolute left-3 top-3 h-4 w-4 text-[#6B6661]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[8px] uppercase font-bold text-[#6B6661] mb-1">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        className="w-full text-xs bg-white border border-[#EAE6DF] px-3.5 py-2.5 rounded-sm text-black font-mono text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] uppercase font-bold text-[#6B6661] mb-1">CVV / CVC</label>
                      <input
                        type="text"
                        maxLength={3}
                        placeholder="312"
                        value={formData.cvv}
                        onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                        className="w-full text-xs bg-white border border-[#EAE6DF] px-3.5 py-2.5 rounded-sm text-black font-mono text-center"
                      />
                    </div>
                  </div>
                </div>
              )}

              {formData.paymentMethod === "wire" && (
                <div className="p-4 bg-[#FAF7F2] border border-[#D4AF37]/40 rounded-sm text-xs leading-relaxed text-[#6B6661] space-y-1.5 font-mono text-[10px]">
                  <span className="font-bold text-black block mb-1 font-sans text-xs">Direct Bank Wire Instructions</span>
                  <div><span className="font-bold text-black">Bank Name:</span> Fidelity Trust Bank</div>
                  <div><span className="font-bold text-black">Account Name:</span> Anngys Cosmetics Enterprise</div>
                  <div><span className="font-bold text-black">Account Number:</span> 0092-2834-1182</div>
                  <div><span className="font-bold text-black">SWIFT Code:</span> FIDENY33XXX</div>
                  <p className="font-sans text-[9px] text-[#6B6661] mt-2 italic leading-normal">
                    * Please state your Full Name as reference during transfer. Orders are dispatched immediately after transfer is flagged by bank operators.
                  </p>
                </div>
              )}

              {formData.paymentMethod === "paystack" && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 leading-relaxed rounded-sm">
                  <span className="font-bold block mb-1">Paystack Instant API Mode</span>
                  Clicking "Place Secure Order" will pop up Paystack's instant secure credit card or local mobile banking gateway for lightning-fast verification.
                </div>
              )}
            </div>

            {/* Submit checkout */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black hover:bg-[#D4AF37] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              {isSubmitting ? "Processing SSL Payment Security..." : `Place Secure Order ($${finalTotal.toFixed(2)})`}
            </button>
          </form>
        </div>

        {/* Right Side: Order summary */}
        <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#EAE6DF] p-6 space-y-6 self-start">
          <div className="border-b border-[#EAE6DF] pb-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#2D2926]">Order Summary</h3>
          </div>

          <div className="divide-y divide-[#EAE6DF]/60 max-h-[250px] overflow-y-auto pr-2 space-y-3">
            {cart.map((item) => {
              const price = item.isWholesalePriceApplied ? item.product.wholesalePrice : (item.product.price * (1 - item.product.discount / 100));
              return (
                <div key={item.product.id} className="flex gap-3 py-3 first:pt-0">
                  <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover bg-white" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-serif font-semibold text-black truncate">{item.product.name}</h4>
                    <span className="text-[9px] text-[#6B6661] uppercase font-bold">Qty: {item.quantity}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-black">${(price * item.quantity).toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          {/* Pricing breakdowns */}
          <div className="space-y-2 border-t border-[#EAE6DF] pt-4 text-xs text-[#6B6661]">
            <div className="flex justify-between">
              <span>Cart Subtotal:</span>
              <span className="font-mono text-black font-bold">${subtotal.toFixed(2)}</span>
            </div>

            {couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Coupon Applied:</span>
                <span className="font-mono font-bold">-${couponDiscount.toFixed(2)}</span>
              </div>
            )}

            {redeemedPointsDiscount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Loyalty Point Discount:</span>
                <span className="font-mono font-bold">-${redeemedPointsDiscount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Estimated Shipping:</span>
              <span>{shippingCost === 0 ? "Free Shipping" : `$${shippingCost.toFixed(2)}`}</span>
            </div>

            <div className="flex justify-between text-sm text-[#1A1A1A] font-bold border-t border-[#EAE6DF]/60 pt-2">
              <span>Grand Total:</span>
              <span className="font-mono text-lg text-black font-black">${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
