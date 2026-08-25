"use client";

import { useContext, useEffect, useState } from "react";
import { AppContext } from "@/context/AppContext";
import { getUserOrdersApi } from "@/lib/api";
import { WindowBox } from "@/components/WindowBox";
import { Package, Truck, CheckCircle, Clock, XCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MyOrdersPage() {
  const { token, products } = useContext(AppContext)!;
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (token) {
        try {
          const res = await getUserOrdersApi(token);
          if (res.data.success) {
            setOrders(res.data.data);
          }
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Processing": return <Clock size={16} />;
      case "Packaged": return <Package size={16} />;
      case "Out for Delivery": return <Truck size={16} />;
      case "Confirmed":
      case "Delivered": return <CheckCircle size={16} />;
      case "Rejected": return <XCircle size={16} />;
      case "Ready for pickup": return <CheckCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Processing": return "text-[#DAADB0] bg-[#DAADB0]/10 border-[#DAADB0]";
      case "Packaged": return "text-amber-500 bg-amber-50 border-amber-200";
      case "Out for Delivery": return "text-blue-400 bg-blue-50 border-blue-200";
      case "Confirmed":
      case "Delivered": return "text-[#C0DBB8] bg-[#C0DBB8]/10 border-[#C0DBB8]";
      case "Rejected": return "text-red-400 bg-red-50 border-red-200";
      case "Ready for pickup": return "text-purple-400 bg-purple-50 border-purple-200";
      default: return "text-stone-500 bg-stone-100 border-stone-200";
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-[#DAADB0] font-black">Loading orders...</div>;
  }

  if (!token) {
    return (
      <div className="max-w-4xl mx-auto py-10 px-4">
        <WindowBox title="My Orders">
          <div className="text-center py-10">
            <h3 className="text-lg font-black text-[#DAADB0] mb-2">Please log in to view your orders 🎀</h3>
          </div>
        </WindowBox>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <WindowBox title="My Orders 📦">
        <div className="p-6">
          <Link href="/products" className="flex items-center gap-1 text-xs font-bold text-[#DAADB0] hover:text-[#C0DBB8] mb-6 transition-colors w-fit">
            <ArrowLeft size={14} /> Back to Shop
          </Link>

          {orders.length === 0 ? (
            <div className="text-center py-10">
              <Package size={48} className="mx-auto text-[#DAADB0] mb-4 opacity-50" />
              <h3 className="text-lg font-black text-stone-600 mb-2">No orders yet!</h3>
              <p className="text-sm text-stone-400">Time to treat yourself 🎀</p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order._id} className="bg-white border-2 border-dashed border-[#F4E9E7] rounded-xl p-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 pb-4 border-b-2 border-dashed border-[#F4E9E7]">
                    <div>
                      <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Order #{order._id.slice(-6)}</p>
                      <p className="text-sm font-bold text-[#DAADB0]">{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold tracking-wide uppercase ${getStatusColor(order.status || 'Processing')}`}>
                      {getStatusIcon(order.status || 'Processing')}
                      {order.status || 'Processing'}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {order.items.map((item: any, idx: number) => {
                      const productDetails = products.find(p => p._id === item.product);
                      const colorVariant = (item.color && productDetails?.colors) 
                        ? productDetails.colors.find((c: any) => c.name === item.color) 
                        : null;
                      const itemImg = colorVariant?.image || productDetails?.image;

                      return (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-3">
                            {itemImg && (
                              <div className="w-8 h-8 rounded-md border border-[#F4E9E7] overflow-hidden bg-white shrink-0">
                                <img src={itemImg} alt="" className="w-full h-full object-cover" />
                              </div>
                            )}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                              <span className="font-bold text-stone-600">{productDetails?.name || 'Product'}</span>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs text-stone-400 bg-[#F4E9E7] px-2 py-0.5 rounded-md font-bold">x{item.quantity}</span>
                                {item.color && (
                                  <span className="text-[10px] bg-[#DAADB0]/10 text-[#DAADB0] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                                    🎨 {item.color}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <span className="font-black text-[#DAADB0]">{productDetails ? productDetails.price * item.quantity : 0} QR</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 pt-4 border-t-2 border-dashed border-[#F4E9E7] flex justify-between items-center">
                    <span className="text-sm font-bold text-stone-400 uppercase tracking-widest">Total</span>
                    <span className="text-lg font-black text-[#C0DBB8]">{order.amount} QR</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </WindowBox>
    </div>
  );
}
