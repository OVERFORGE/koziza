"use client";
import { useContext, useState } from "react";
import { AppContext } from "@/context/AppContext";
import { WindowBox } from "@/components/WindowBox";
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft, CheckCircle, QrCode } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/context/ToastContext";
import { placeOrderApi } from "@/lib/api";
import dynamic from "next/dynamic";
import axios from "axios";
import { useEffect } from "react";

const MapPicker = dynamic(() => import('@/components/MapPicker'), { ssr: false });

function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2-lat1);
  const dLon = deg2rad(lon2-lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c; // Distance in km
}

function deg2rad(deg: number) {
  return deg * (Math.PI/180);
}

export default function CartPage() {
  const { cartProducts, products, addToCart, removeFromCart, token, setShowLogin, setToken } = useContext(AppContext)!;
  const { showToast } = useToast();
  const [promoCode, setPromoCode] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [addressData, setAddressData] = useState({ firstName: "", lastName: "", email: "", phone: "", fullAddress: "" });
  
  const [paymentImage, setPaymentImage] = useState<File | null>(null);

  const [deliveryMode, setDeliveryMode] = useState<"delivery" | "pickup">("delivery");

  const [artistLocation, setArtistLocation] = useState<{lat: number, lng: number} | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    if (showCheckout && !artistLocation) {
      axios.get<any>("/api/settingsRoute?key=artistLocation").then(res => {
        if (res.data.success && res.data.data) {
          setArtistLocation(res.data.data);
        } else {
          // Fallback to central Doha if artist hasn't set their location
          setArtistLocation({ lat: 25.2854, lng: 51.5310 });
        }
      }).catch(() => {
        // Fallback on error
        setArtistLocation({ lat: 25.2854, lng: 51.5310 });
      });
    }
  }, [showCheckout, artistLocation]);

  let estimatedDeliveryFee = 0;
  if (artistLocation && userLocation) {
    const km = getDistanceFromLatLonInKm(artistLocation.lat, artistLocation.lng, userLocation.lat, userLocation.lng);
    const base_fare = 10.0;
    const per_km_rate = 1.0;
    const estimated_fee = base_fare + (km * per_km_rate);
    estimatedDeliveryFee = Math.max(20, Math.round(estimated_fee));
  }

  const cartItems = Object.keys(cartProducts).map(key => {
    const [productId, colorName] = key.split(":::");
    const product = products.find(p => p._id === productId);
    if (!product) return null;

    const colorVariant = (colorName && product.colors)
      ? product.colors.find(c => c.name === colorName)
      : null;
    const itemImage = colorVariant?.image || product.image;

    return {
      key,
      product,
      color: colorName || null,
      colorVariant,
      itemImage,
      quantity: cartProducts[key]
    };
  }).filter((item): item is NonNullable<typeof item> => item !== null && item.quantity > 0);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const cutuTax = subtotal > 0 ? 10 : 0;
  const total = subtotal + cutuTax;

  if (orderComplete) {
    return (
      <div className="max-w-md mx-auto py-20 px-4">
        <WindowBox title="Order Confirmed! 🎀">
          <div className="text-center py-10 px-4">
            <CheckCircle size={64} className="mx-auto text-[#C0DBB8] mb-6" />
            <h2 className="text-xl font-black text-[#DAADB0] mb-4">Payment Sent & Order Placed! 🎀</h2>
            <p className="text-sm text-stone-500 font-bold mb-8">
              We've sent an email confirmation. The artist will verify your Fawran payment and update your order status to Confirmed.
            </p>
            <div className="flex flex-col gap-4">
              <a href="/my-orders" className="bg-[#C0DBB8] text-white px-8 py-3 rounded-full font-black tracking-wide shadow-[3px_3px_0px_#DAADB0] hover:-translate-y-1 transition-all inline-block">
                Track My Order
              </a>
            </div>
          </div>
        </WindowBox>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <WindowBox title="🛒 your shopping cart">
        {cartItems.length === 0 ? (
          <div className="text-center py-16 flex flex-col items-center">
            <div className="w-24 h-24 bg-[#F4E9E7] rounded-full flex items-center justify-center text-[#DAADB0] mb-4">
              <span className="text-4xl">🎀</span>
            </div>
            <h3 className="text-xl font-bold text-[#DAADB0] mb-2">Your cart is empty!</h3>
            <p className="text-sm text-stone-500 mb-6">Looks like you haven't added anything yet.</p>
            <Link href="/products" className="bg-[#C0DBB8] text-white px-6 py-2.5 rounded-full font-bold shadow-[2px_2px_0px_#DAADB0] hover:translate-y-[1px] hover:shadow-none transition-all text-sm flex items-center gap-2">
              Browse Shop <ArrowRight size={16} />
            </Link>
          </div>
        ) : showPayment ? (
          <div className="text-center py-10 flex flex-col items-center bg-white border-2 border-dashed border-[#DAADB0] rounded-xl max-w-lg mx-auto">
            <h2 className="text-xl font-black text-[#DAADB0] mb-2 flex items-center gap-2"><QrCode size={20} /> Fawran Payment</h2>
            <p className="text-sm text-stone-500 mb-6">Scan the QR code below or send {total} QR to the Fawran Alias to complete your purchase.</p>
            
            <div className="bg-[#F4E9E7]/30 p-4 rounded-lg border-2 border-[#DAADB0] mb-6 overflow-hidden">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=QA92QIIB000000002222208449201`} alt="Fawran QR Code" className="w-48 h-48 mx-auto rounded-md shadow-sm bg-white" />
              <p className="mt-4 font-bold text-[#DAADB0] text-sm break-all">QA92 QIIB 0000 0000 2222 2084 4920 1</p>
              <p className="text-xs font-bold text-stone-400 uppercase mt-1">Fawran IBAN</p>
            </div>

            <button onClick={async () => {
              try {
                // Formatting cart items for placeOrderApi with color variants
                const items = cartItems.map(item => ({
                  product: item.product._id,
                  color: item.color || undefined,
                  quantity: item.quantity
                }));
                let finalAddressData: any = { ...addressData, coordinates: userLocation, estimatedDeliveryFee, deliveryMode };
                if (deliveryMode === 'pickup') {
                  finalAddressData.fullAddress = "Pickup Request";
                  finalAddressData.coordinates = null;
                  finalAddressData.estimatedDeliveryFee = 0;
                }
                const res = await placeOrderApi({ items, amount: total, address: finalAddressData }, token);
                if (res.data.success) {
                  showToast("Payment confirmed! Your order is processing 🎀", "success");
                  setOrderComplete(true);
                } else {
                  showToast(res.data.message || "Failed to place order", "error");
                }
              } catch(e: any) {
                console.error(e);
                showToast("Failed to place order. Check network.", "error");
              }
            }} className="w-full max-w-xs bg-[#C0DBB8] text-white py-3 rounded-lg font-bold shadow-[4px_4px_0px_#DAADB0] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#DAADB0] transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-sm">
              Confirm Payment Sent <CheckCircle size={16} />
            </button>
            <button onClick={() => setShowPayment(false)} className="mt-4 text-xs font-bold text-stone-400 hover:text-stone-600">Cancel & Go Back</button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Area: Cart Table or Checkout Form */}
            <div className="flex-1 overflow-x-auto">
              {showCheckout ? (
                <div className="bg-white border-2 border-dashed border-[#DAADB0] rounded-xl p-6">
                  <button onClick={() => setShowCheckout(false)} className="flex items-center gap-1 text-xs font-bold text-[#DAADB0] hover:text-[#C0DBB8] mb-6 transition-colors">
                    <ArrowLeft size={14} /> Back to Cart
                  </button>
                  <h2 className="text-xl font-black text-[#DAADB0] mb-4">Customer Information</h2>
                  
                  <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowPayment(true); }}>
                    {/* Delivery Mode Selector */}
                    <div className="flex gap-4 mb-4">
                      <label className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${deliveryMode === 'delivery' ? 'border-[#DAADB0] bg-[#F4E9E7]/30' : 'border-[#F4E9E7] bg-white hover:border-[#DAADB0]/50'}`}>
                        <input type="radio" name="deliveryMode" value="delivery" checked={deliveryMode === 'delivery'} onChange={() => setDeliveryMode("delivery")} className="sr-only" />
                        <span className="text-xl mb-2">🚚</span>
                        <span className="font-bold text-[#DAADB0] text-sm text-center">Delivery<br/><span className="text-[10px] text-stone-400">(via Snoosend)</span></span>
                      </label>
                      <label className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${deliveryMode === 'pickup' ? 'border-[#C0DBB8] bg-[#C0DBB8]/10' : 'border-[#F4E9E7] bg-white hover:border-[#C0DBB8]/50'}`}>
                        <input type="radio" name="deliveryMode" value="pickup" checked={deliveryMode === 'pickup'} onChange={() => setDeliveryMode("pickup")} className="sr-only" />
                        <span className="text-xl mb-2">🏠</span>
                        <span className="font-bold text-[#C0DBB8] text-sm text-center">Pickup<br/><span className="text-[10px] text-stone-400">(Artist's Place)</span></span>
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">First Name</label>
                        <input required type="text" onChange={(e) => setAddressData({...addressData, firstName: e.target.value})} className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2.5 rounded-md text-sm transition-colors" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">Last Name</label>
                        <input required type="text" onChange={(e) => setAddressData({...addressData, lastName: e.target.value})} className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2.5 rounded-md text-sm transition-colors" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">Email Address</label>
                        <input required type="email" onChange={(e) => setAddressData({...addressData, email: e.target.value})} className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2.5 rounded-md text-sm transition-colors" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">Phone</label>
                        <input required type="tel" onChange={(e) => setAddressData({...addressData, phone: e.target.value})} className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2.5 rounded-md text-sm transition-colors" />
                      </div>
                    </div>

                    {deliveryMode === "delivery" && (
                      <>
                        <div>
                          <label className="block text-xs font-bold text-[#DAADB0] mb-1">Full Address Line</label>
                          <input required type="text" placeholder="e.g. Building 12, Street 34, Zone 56" onChange={(e) => setAddressData({...addressData, fullAddress: e.target.value})} className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2.5 rounded-md text-sm transition-colors" />
                        </div>

                        <div className="pt-2">
                          <label className="block text-xs font-bold text-[#DAADB0] mb-2">Delivery Address (Pin on Map or Search)</label>
                          <MapPicker position={userLocation} onPositionChange={setUserLocation} />
                        </div>
                      </>
                    )}

                    <div className="pt-4 border-t-2 border-dashed border-[#F4E9E7]">
                      <button 
                        type="submit" 
                        disabled={deliveryMode === 'delivery' && !userLocation}
                        className="w-full bg-[#DAADB0] text-white py-3 rounded-lg font-bold shadow-[4px_4px_0px_#C0DBB8] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#C0DBB8] disabled:opacity-50 transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-sm"
                      >
                        {(deliveryMode === 'pickup' || userLocation) ? "Proceed to Payment" : "Please select a location on the map"} <ArrowRight size={16} />
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-dashed border-[#F4E9E7]">
                    <th className="py-3 px-2 text-xs font-bold text-[#DAADB0] uppercase tracking-wider">Item</th>
                    <th className="py-3 px-2 text-xs font-bold text-[#DAADB0] uppercase tracking-wider">Title</th>
                    <th className="py-3 px-2 text-xs font-bold text-[#DAADB0] uppercase tracking-wider text-center">Price</th>
                    <th className="py-3 px-2 text-xs font-bold text-[#DAADB0] uppercase tracking-wider text-center">Qty</th>
                    <th className="py-3 px-2 text-xs font-bold text-[#DAADB0] uppercase tracking-wider text-center">Total</th>
                    <th className="py-3 px-2 text-xs font-bold text-[#DAADB0] uppercase tracking-wider text-center">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, idx) => (
                    <tr key={idx} className="border-b border-dashed border-stone-100 hover:bg-[#F4E9E7]/30 transition-colors">
                      <td className="py-4 px-2">
                        <div className="w-16 h-16 bg-white rounded-md border border-[#F4E9E7] overflow-hidden flex items-center justify-center">
                          <img src={item.itemImage} alt={item.product.name} className="w-full h-full object-cover" />
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <Link href={`/products/${item.product._id}`} className="font-bold text-stone-600 hover:text-[#DAADB0] transition-colors text-sm block">
                          {item.product.name}
                        </Link>
                        {item.color && (
                          <div className="mt-1 flex items-center gap-1.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-stone-200 inline-block shrink-0 shadow-inner"
                              style={{ backgroundColor: item.colorVariant?.colorCode || "#DAADB0" }}
                            />
                            <span className="text-[10px] font-bold text-[#DAADB0] bg-[#DAADB0]/10 px-2 py-0.5 rounded-full">
                              Color: {item.color}
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-2 text-center text-sm font-medium text-stone-500">QR {item.product.price}</td>
                      <td className="py-4 px-2 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => removeFromCart(item.key)} className="w-6 h-6 rounded-md bg-[#F4E9E7] text-[#DAADB0] flex items-center justify-center hover:bg-[#DAADB0] hover:text-white transition-colors cursor-pointer">
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => addToCart(item.product._id, item.color || undefined)} className="w-6 h-6 rounded-md bg-[#F4E9E7] text-[#DAADB0] flex items-center justify-center hover:bg-[#C0DBB8] hover:text-white transition-colors cursor-pointer">
                            <Plus size={12} />
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-center text-sm font-black text-[#DAADB0]">QR {item.product.price * item.quantity}</td>
                      <td className="py-4 px-2 text-center">
                        <button onClick={() => {
                          const qty = item.quantity;
                          for(let i=0; i<qty; i++) removeFromCart(item.key);
                        }} className="text-red-300 hover:text-red-500 transition-colors p-2 cursor-pointer">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              )}
            </div>

            {/* Totals Section */}
            <div className="w-full lg:w-80 space-y-6">
              <div className="bg-[#F4E9E7]/50 rounded-xl p-5 border border-[#DAADB0]">
                <h3 className="font-bold text-lg text-[#DAADB0] mb-4 border-b-2 border-dashed border-[#DAADB0] pb-2">Cart Totals</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500 font-medium">Subtotal</span>
                    <span className="font-bold text-stone-600">QR {subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500 font-medium">Cutu's Cuteness Tax</span>
                    <span className="font-bold text-stone-600">QR {cutuTax}</span>
                  </div>
                  {showCheckout && deliveryMode === 'delivery' && userLocation && (
                    <div className="flex justify-between text-sm pt-2 border-t border-dashed border-[#F4E9E7]">
                      <span className="text-[#DAADB0] font-bold">Delivery Fee (Est.)</span>
                      <span className="font-black text-[#DAADB0]">QR {estimatedDeliveryFee}</span>
                    </div>
                  )}
                </div>

                {showCheckout && deliveryMode === 'delivery' && userLocation && (
                  <p className="text-[10px] font-bold text-stone-400 mb-4 bg-white p-2 rounded-lg border border-[#F4E9E7]">
                    Note: Delivery fee is an estimate based on distance to your pinned location. <span className="text-[#DAADB0]">It must be paid directly to the Snoonu driver upon delivery.</span>
                  </p>
                )}

                <div className="flex justify-between text-lg border-t-2 border-dashed border-[#DAADB0] pt-4 mb-6">
                  <span className="font-black text-[#DAADB0]">Total</span>
                  <span className="font-black text-[#C0DBB8]">QR {total}</span>
                </div>

                {!showCheckout && (
                  <button onClick={() => {
                    if (!token) {
                      showToast("Please login to proceed to checkout 🎀", "info");
                      setShowLogin(true);
                      return;
                    }
                    setShowCheckout(true);
                  }} className="w-full bg-[#C0DBB8] text-white py-3 rounded-lg font-bold shadow-[4px_4px_0px_#DAADB0] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#DAADB0] transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-sm">
                    Proceed to Checkout <ArrowRight size={16} />
                  </button>
                )}
              </div>

              <div className="bg-white rounded-xl p-4 border border-dashed border-[#F4E9E7]">
                <p className="text-xs font-bold text-stone-500 mb-2">If you have a promo code, Enter it here</p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Promo Code" 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2 rounded-md text-sm text-stone-600 transition-colors"
                  />
                  <button className="bg-stone-800 text-white px-4 py-2 rounded-md text-xs font-bold hover:bg-stone-700 transition-colors">
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </WindowBox>
    </div>
  );
}
