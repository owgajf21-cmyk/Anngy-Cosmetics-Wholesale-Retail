import React, { useState, useEffect } from "react";
import { X, Mail, Sparkles, Check } from "lucide-react";

interface ExitIntentPopupProps {
  onApplyCoupon: (couponCode: string) => void;
}

export default function ExitIntentPopup({ onApplyCoupon }: ExitIntentPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // clientY < 15 is usually indicating the user heading to the tabs/URL bar
      if (e.clientY < 15) {
        const isDismissed = sessionStorage.getItem("anngys-exit-dismissed");
        if (!isDismissed) {
          setIsVisible(true);
        }
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("anngys-exit-dismissed", "true");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubmitted(true);
    // Automatically apply the coupon code to their active session
    onApplyCoupon("ANNGYS10");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-[9999] animate-fadeIn">
      <div className="bg-[#FCFBF8] border-2 border-[#D4AF37] max-w-lg w-full relative p-8 sm:p-12 overflow-hidden shadow-2xl">
        {/* Subtle gold decorative background */}
        <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37]"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#FAF7F2] rounded-full border border-[#D4AF37]/15"></div>

        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 text-[#6B6661] hover:text-black transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <div className="text-center relative z-10">
            <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block mb-3">
              Wait! Before you leave...
            </span>
            <h3 className="text-3xl font-serif font-semibold text-[#1A1A1A] mb-3 leading-tight">
              Get 10% Off Your First Order
            </h3>
            <p className="text-xs text-[#6B6661] max-w-sm mx-auto leading-relaxed mb-8">
              Join our exclusive beauty network. Subscribe to our newsletter to receive the **ANNGYS10** promo code (10% OFF all retail) and secret flash wholesale invitations.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3 max-w-md mx-auto">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your premium email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#EAE6DF] text-xs px-4 py-3.5 pl-10 focus:outline-none focus:border-[#D4AF37] text-black rounded-sm"
                />
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B6661]" />
              </div>
              <button
                type="submit"
                className="w-full bg-black hover:bg-[#D4AF37] text-white py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Claim My 10% Voucher
              </button>
            </form>

            <button
              onClick={handleDismiss}
              className="mt-4 text-[10px] text-[#6B6661] uppercase tracking-widest underline hover:text-black"
            >
              No thanks, I prefer paying full price
            </button>
          </div>
        ) : (
          <div className="text-center relative z-10 animate-fadeIn">
            <div className="w-12 h-12 bg-white border border-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-5">
              <Check className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.25em] block mb-2">
              Welcome to the Hub
            </span>
            <h3 className="text-2xl font-serif font-medium text-[#1A1A1A] mb-4">
              Promo Code Activated!
            </h3>
            <p className="text-xs text-[#6B6661] max-w-sm mx-auto leading-relaxed mb-6">
              Thank you for subscribing. We've automatically applied the **ANNGYS10** discount (10% off) to your cart session.
            </p>

            <div className="bg-[#FAF7F2] border border-dashed border-[#D4AF37] p-4 max-w-xs mx-auto mb-8 rounded-sm">
              <div className="text-[10px] text-[#6B6661] uppercase tracking-wider mb-1">Your Exclusive Code</div>
              <div className="text-xl font-bold font-mono tracking-widest text-[#2D2926]">ANNGYS10</div>
            </div>

            <button
              onClick={handleDismiss}
              className="bg-black text-white px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#D4AF37] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
