import React, { useState } from "react";
import { User, ClipboardList, Heart, MapPin, RefreshCw, FileText, Award, Star, ShoppingBag, Trash2 } from "lucide-react";
import { Product, CartItem, Order, UserProfile } from "../types";

interface AccountPanelProps {
  userProfile: UserProfile;
  orders: Order[];
  wishlist: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onNavigateToCatalog: () => void;
}

export default function AccountPanel({
  userProfile,
  orders,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
  onNavigateToCatalog
}: AccountPanelProps) {
  const [activeTab, setActiveTab] = useState<"orders" | "wishlist" | "addresses" | "returns" | "invoices" | "rewards" | "profile">("profile");
  
  // Local state for address form simulation
  const [address, setAddress] = useState(userProfile.address);
  const [city, setCity] = useState(userProfile.city);
  const [postalCode, setPostalCode] = useState(userProfile.postalCode);
  const [profileName, setProfileName] = useState(userProfile.name);
  const [profilePhone, setProfilePhone] = useState(userProfile.phone);

  const [returnSuccess, setReturnSuccess] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-fadeIn space-y-10">
      
      {/* HEADER SUMMARY */}
      <div className="bg-[#FAF7F2] border border-[#EAE6DF] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-black text-white text-2xl font-serif font-bold flex items-center justify-center rounded-full">
            {profileName[0]}
          </div>
          <div>
            <h2 className="text-xl font-serif font-medium text-black">{profileName}</h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase font-semibold text-[#6B6661] mt-1.5 tracking-wider">
              <span>{userProfile.email}</span>
              <span>•</span>
              <span className="text-[#D4AF37] font-bold">Loyalty Tier: {userProfile.tier} ({userProfile.loyaltyPoints} Points)</span>
            </div>
          </div>
        </div>

        {/* Loyalty Quick Card */}
        <div className="bg-white p-4 border border-[#EAE6DF] rounded-sm max-w-xs text-center flex-shrink-0">
          <span className="text-[#D4AF37] text-[8px] font-bold uppercase tracking-[0.2em] block mb-1">Your Rewards Vault</span>
          <div className="text-lg font-bold font-mono tracking-wide">{userProfile.loyaltyPoints} pts</div>
          <p className="text-[9px] text-[#6B6661] uppercase mt-1">Next tier: silver at 500 points</p>
        </div>
      </div>

      {/* BODY WITH NAVIGATION RAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Nav list - Desktop */}
        <nav className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto pb-2 lg:pb-0 gap-2 text-xs font-bold uppercase tracking-widest text-[#6B6661]">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-3 text-left transition-colors whitespace-nowrap cursor-pointer rounded-sm flex items-center gap-2 ${
              activeTab === "profile" ? "bg-black text-[#FCFBF8]" : "bg-white border border-[#EAE6DF] hover:bg-gray-50"
            }`}
          >
            <User className="h-4 w-4 text-[#D4AF37]" />
            <span>Profile Details</span>
          </button>
          
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-3 text-left transition-colors whitespace-nowrap cursor-pointer rounded-sm flex items-center gap-2 ${
              activeTab === "orders" ? "bg-black text-[#FCFBF8]" : "bg-white border border-[#EAE6DF] hover:bg-gray-50"
            }`}
          >
            <ClipboardList className="h-4 w-4 text-[#D4AF37]" />
            <span>My Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("wishlist")}
            className={`px-4 py-3 text-left transition-colors whitespace-nowrap cursor-pointer rounded-sm flex items-center gap-2 ${
              activeTab === "wishlist" ? "bg-black text-[#FCFBF8]" : "bg-white border border-[#EAE6DF] hover:bg-gray-50"
            }`}
          >
            <Heart className="h-4 w-4 text-[#D4AF37]" />
            <span>Wishlist ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("addresses")}
            className={`px-4 py-3 text-left transition-colors whitespace-nowrap cursor-pointer rounded-sm flex items-center gap-2 ${
              activeTab === "addresses" ? "bg-black text-[#FCFBF8]" : "bg-white border border-[#EAE6DF] hover:bg-gray-50"
            }`}
          >
            <MapPin className="h-4 w-4 text-[#D4AF37]" />
            <span>Address Book</span>
          </button>

          <button
            onClick={() => setActiveTab("returns")}
            className={`px-4 py-3 text-left transition-colors whitespace-nowrap cursor-pointer rounded-sm flex items-center gap-2 ${
              activeTab === "returns" ? "bg-black text-[#FCFBF8]" : "bg-white border border-[#EAE6DF] hover:bg-gray-50"
            }`}
          >
            <RefreshCw className="h-4 w-4 text-[#D4AF37]" />
            <span>Returns Center</span>
          </button>

          <button
            onClick={() => setActiveTab("invoices")}
            className={`px-4 py-3 text-left transition-colors whitespace-nowrap cursor-pointer rounded-sm flex items-center gap-2 ${
              activeTab === "invoices" ? "bg-black text-[#FCFBF8]" : "bg-white border border-[#EAE6DF] hover:bg-gray-50"
            }`}
          >
            <FileText className="h-4 w-4 text-[#D4AF37]" />
            <span>Invoices</span>
          </button>

          <button
            onClick={() => setActiveTab("rewards")}
            className={`px-4 py-3 text-left transition-colors whitespace-nowrap cursor-pointer rounded-sm flex items-center gap-2 ${
              activeTab === "rewards" ? "bg-black text-[#FCFBF8]" : "bg-white border border-[#EAE6DF] hover:bg-gray-50"
            }`}
          >
            <Award className="h-4 w-4 text-[#D4AF37]" />
            <span>Loyalty & Rewards</span>
          </button>
        </nav>

        {/* Tabs panel */}
        <div className="lg:col-span-9 bg-white border border-[#EAE6DF] p-6 sm:p-8">
          
          {/* PROFILE DETAILS TAB */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="border-b border-[#EAE6DF] pb-3 mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#2D2926]">Profile Information</h3>
                <p className="text-[11px] text-[#6B6661] uppercase">Manage your personal and security configurations.</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); alert("Profile updated successfully!"); }} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">Full Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">Email Address</label>
                  <input
                    type="email"
                    disabled
                    value={userProfile.email}
                    className="w-full text-xs bg-gray-100 border border-[#EAE6DF] px-4 py-3 rounded-sm text-[#6B6661] cursor-not-allowed"
                  />
                  <p className="text-[8px] text-[#6B6661]/70 uppercase tracking-wide mt-1">Contact customer care to change email credentials.</p>
                </div>

                <button
                  type="submit"
                  className="bg-black hover:bg-[#D4AF37] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Save Settings
                </button>
              </form>
            </div>
          )}

          {/* MY ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <div className="border-b border-[#EAE6DF] pb-3 mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#2D2926]">Order History</h3>
                <p className="text-[11px] text-[#6B6661] uppercase">Track active deliveries and view previous purchases.</p>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-10 space-y-4">
                  <ClipboardList className="h-8 w-8 text-[#6B6661] mx-auto" />
                  <p className="text-xs text-[#6B6661]">You haven't placed any orders yet.</p>
                  <button onClick={onNavigateToCatalog} className="bg-black text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest">
                    Explore Products
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-[#EAE6DF] bg-white">
                      {/* Order top bar */}
                      <div className="bg-[#FAF7F2] p-4 flex flex-wrap justify-between items-center gap-3 border-b border-[#EAE6DF]">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase tracking-wider text-[#6B6661] font-semibold">ID: #{order.id}</span>
                          <div className="text-[9px] text-[#6B6661] uppercase">Placed on {order.date}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-bold text-black font-mono">${order.totalAmount.toFixed(2)}</span>
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 ${
                            order.status === "Delivered" ? "bg-emerald-50 text-emerald-800" :
                            order.status === "Shipped" ? "bg-amber-50 text-amber-800" : "bg-neutral-100 text-neutral-800"
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="p-4 divide-y divide-gray-50">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex gap-4 py-3 first:pt-0 last:pb-0 items-center">
                            <img src={item.image} alt={item.productName} className="w-10 h-10 object-cover" />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold truncate text-black">{item.productName}</h4>
                              <p className="text-[10px] text-[#6B6661] uppercase mt-0.5">Quantity: {item.quantity}</p>
                            </div>
                            <span className="text-xs font-mono font-bold text-black">${item.pricePaid.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Shipping information */}
                      {order.trackingNumber && (
                        <div className="p-4 bg-gray-50 border-t border-[#EAE6DF] flex flex-wrap justify-between items-center text-[10px] text-[#6B6661] uppercase tracking-wide">
                          <span>Delivery via Global Freight</span>
                          <span>Tracking: <span className="font-bold font-mono text-black">{order.trackingNumber}</span></span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* WISHLIST TAB */}
          {activeTab === "wishlist" && (
            <div className="space-y-6">
              <div className="border-b border-[#EAE6DF] pb-3 mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#2D2926]">My Favorites</h3>
                <p className="text-[11px] text-[#6B6661] uppercase">Items you saved for future purchases.</p>
              </div>

              {wishlist.length === 0 ? (
                <div className="text-center py-10 space-y-4">
                  <Heart className="h-8 w-8 text-[#6B6661] mx-auto" />
                  <p className="text-xs text-[#6B6661]">Your favorites folder is empty.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlist.map((prod) => (
                    <div key={prod.id} className="flex gap-4 p-3 bg-white border border-[#EAE6DF] relative">
                      <button
                        onClick={() => onRemoveFromWishlist(prod.id)}
                        className="absolute top-2 right-2 text-[#6B6661] hover:text-rose-500"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                      <img src={prod.image} alt={prod.name} className="w-16 h-16 object-cover bg-[#FAF7F2]" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-serif font-medium text-black line-clamp-1 pr-6">{prod.name}</h4>
                          <span className="text-[9px] font-mono font-bold text-[#6B6661] block mt-0.5">${prod.price}</span>
                        </div>
                        <button
                          onClick={() => {
                            onAddToCart(prod);
                            onRemoveFromWishlist(prod.id);
                          }}
                          className="w-full bg-black hover:bg-[#D4AF37] text-white py-1.5 text-[9px] font-bold uppercase tracking-widest transition-colors mt-2"
                        >
                          Push to Bag
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ADDRESS BOOK TAB */}
          {activeTab === "addresses" && (
            <div className="space-y-6">
              <div className="border-b border-[#EAE6DF] pb-3 mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#2D2926]">Billing & Shipping Locations</h3>
                <p className="text-[11px] text-[#6B6661] uppercase">Modify destination locations for quick checkout.</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); alert("Addresses updated successfully!"); }} className="space-y-4">
                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">Default Destination Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">Postal / Zip Code</label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-black hover:bg-[#D4AF37] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Update Address
                </button>
              </form>
            </div>
          )}

          {/* RETURNS CENTER TAB */}
          {activeTab === "returns" && (
            <div className="space-y-6">
              <div className="border-b border-[#EAE6DF] pb-3 mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#2D2926]">Return Policy & Request</h3>
                <p className="text-[11px] text-[#6B6661] uppercase">Return authentic items within 14 days of delivery.</p>
              </div>

              {!returnSuccess ? (
                <form onSubmit={(e) => { e.preventDefault(); setReturnSuccess(true); }} className="space-y-4">
                  <div className="p-4 bg-gray-50 border border-[#EAE6DF] text-xs text-[#6B6661] leading-relaxed">
                    <span className="font-bold text-black block mb-1 uppercase tracking-wider text-[9px]">Anngys Return Policy</span>
                    Due to hygiene rules, opened cosmetics or makeup cannot be returned under any condition. If you received a damaged bottle, or wrong batch variation, we authorize full returns. Shipping labels are provided.
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">Select Order ID</label>
                    <select className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black">
                      {orders.map(o => (
                        <option key={o.id} value={o.id}>Order ID: #{o.id} - ${o.totalAmount}</option>
                      ))}
                      {orders.length === 0 && <option>No Orders Available</option>}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-wider text-black mb-1.5">Reason for return</label>
                    <textarea rows={3} placeholder="Damage during transit, expired batch, incorrect shade..." className="w-full text-xs bg-[#FAF7F2] border border-[#EAE6DF] px-4 py-3 rounded-sm text-black resize-none"></textarea>
                  </div>

                  <button type="submit" disabled={orders.length === 0} className="bg-black hover:bg-[#D4AF37] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest disabled:opacity-45">
                    Request Return Voucher
                  </button>
                </form>
              ) : (
                <div className="p-6 border border-dashed border-[#D4AF37] bg-[#FAF7F2] text-center animate-fadeIn">
                  <span className="text-[#D4AF37] text-xs font-bold uppercase block mb-1">Voucher Granted</span>
                  <h4 className="text-lg font-serif mb-2">Request Processed</h4>
                  <p className="text-xs text-[#6B6661] leading-relaxed mb-4">We've generated a Return Authorization voucher for you. Please check your email for the free return shipping PDF sticker.</p>
                  <button onClick={() => setReturnSuccess(false)} className="text-[10px] font-bold uppercase tracking-widest text-black underline">Back to Returns</button>
                </div>
              )}
            </div>
          )}

          {/* INVOICES GENERATOR TAB */}
          {activeTab === "invoices" && (
            <div className="space-y-6">
              <div className="border-b border-[#EAE6DF] pb-3 mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#2D2926]">PDF Purchase Invoices</h3>
                <p className="text-[11px] text-[#6B6661] uppercase">Retrieve official bookkeeping invoices for retail & bulk orders.</p>
              </div>

              {orders.length === 0 ? (
                <p className="text-xs text-[#6B6661] text-center py-6">No purchase records found to generate invoices.</p>
              ) : (
                <div className="space-y-3">
                  {orders.map(o => (
                    <div key={o.id} className="flex justify-between items-center p-4 bg-[#FAF7F2] border border-[#EAE6DF]">
                      <div>
                        <span className="text-xs font-mono font-bold">INV-{o.id}</span>
                        <div className="text-[10px] text-[#6B6661] uppercase mt-0.5">Total Amount: ${o.totalAmount}</div>
                      </div>
                      <button
                        onClick={() => {
                          alert(`Downloading INV-${o.id}.pdf into bookkeeping folders...`);
                        }}
                        className="bg-black hover:bg-[#D4AF37] text-white text-[9px] font-bold uppercase tracking-widest px-4 py-2"
                      >
                        Download PDF
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* LOYALTY & REWARDS DETAILS TAB */}
          {activeTab === "rewards" && (
            <div className="space-y-6">
              <div className="border-b border-[#EAE6DF] pb-3 mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#2D2926]">Anngys Loyalty Club</h3>
                <p className="text-[11px] text-[#6B6661] uppercase">Collect beauty points and claim direct cash discounts.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-[#FAF7F2] border border-[#EAE6DF] text-center">
                  <span className="text-xs text-[#D4AF37] uppercase tracking-wider font-bold block mb-1">Points Balance</span>
                  <div className="text-2xl font-bold font-mono text-black">{userProfile.loyaltyPoints}</div>
                  <span className="text-[9px] text-[#6B6661] uppercase tracking-wide">Points earned from checkout</span>
                </div>
                <div className="p-5 bg-[#FAF7F2] border border-[#EAE6DF] text-center">
                  <span className="text-xs text-[#D4AF37] uppercase tracking-wider font-bold block mb-1">Club Membership Tier</span>
                  <div className="text-xl font-bold font-serif text-black">{userProfile.tier} Status</div>
                  <span className="text-[9px] text-emerald-600 uppercase font-bold tracking-wider">Earn points at 1.5x speed</span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#EAE6DF]/60">
                <h4 className="text-[10px] uppercase font-bold tracking-widest text-black">How to Earn Points:</h4>
                <ul className="space-y-2 text-xs text-[#6B6661] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-[#D4AF37] font-bold">1.</span>
                    <span>Earn 10 beauty points for every $10 spent on authentic retail goods.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D4AF37] font-bold">2.</span>
                    <span>Double points multiplier on your registered birthday week!</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D4AF37] font-bold">3.</span>
                    <span>Refer a friend to receive 50 bonus points immediately upon their first purchase.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
