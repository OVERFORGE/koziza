"use client";

import { useState, useEffect, useContext } from "react";
import { AppContext } from "@/context/AppContext";
import { getAllOrdersApi, updateOrderStatusApi, fetchProducts } from "@/lib/api";
import { WindowBox } from "@/components/WindowBox";
import { useToast } from "@/context/ToastContext";
import { PackageOpen, PackagePlus, Edit2, Trash2, FolderPlus, Image as ImageIcon, BookOpen } from "lucide-react";
import axios from "axios";

export default function AdminDashboard() {
  const { token } = useContext(AppContext)!;
  const { showToast } = useToast();
  
  const [activeTab, setActiveTab] = useState<"orders" | "products" | "categories" | "guestbook">("orders");
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [guestbookEntries, setGuestbookEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Product Form State
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  
  const fetchAdminData = async () => {
    setLoading(true);
    try {
      if (token) {
        const orderRes = await getAllOrdersApi(token);
        setOrders(orderRes.data.data || []);
      }
      const prodRes = await fetchProducts();
      setProducts(prodRes.data || []);
      
      const catRes = await axios.get<any>("/api/categoryRoute");
      if (catRes.data.success) {
        setCategories(catRes.data.data);
      }
      
      const gbRes = await axios.get<any>("/api/guestbookRoute");
      if (gbRes.data.success) {
        setGuestbookEntries(gbRes.data.data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAdminData();
  }, [token]);

  const [categoryName, setCategoryName] = useState("");

  const handleUpdateStatus = async (orderId: string, status: string) => {
    try {
      await updateOrderStatusApi(orderId, status, token);
      showToast("Order status updated!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to update status", "error");
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("/api/categoryRoute", { name: categoryName });
      showToast("Category added!", "success");
      setCategoryName("");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to add category", "error");
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await axios.delete(`/api/categoryRoute?id=${id}`);
      showToast("Category deleted!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to delete", "error");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      
      if (editingProduct) {
        formData.append("action", "change-detail");
        formData.append("_id", editingProduct._id);
      } else {
        formData.append("action", "add-product");
      }

      // Handle file input manually to append multiple files
      const fileInput = form.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput && fileInput.files) {
        const files = Array.from(fileInput.files).slice(0, 5); // limit to 5
        files.forEach((file, idx) => {
          formData.append(`image${idx}`, file);
        });
      }

      await axios.post("/api/admin", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      
      showToast(`Product ${editingProduct ? "updated" : "added"}!`, "success");
      setShowAddProduct(false);
      setEditingProduct(null);
      fetchAdminData();
    } catch (e) {
      showToast("Failed to save product", "error");
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.post("/api/admin", { action: "delete-product", id }, { headers: { "Content-Type": "multipart/form-data" } }); // FormData workaround? Wait, axios.post with json is not handled by api/admin
      // Actually /api/admin handles form data.
      const fd = new FormData();
      fd.append("action", "delete-product");
      fd.append("id", id);
      await axios.post("/api/admin", fd);
      showToast("Product deleted!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to delete", "error");
    }
  };

  const handleDeleteGuestbook = async (id: string) => {
    if (!confirm("Are you sure you want to delete this guestbook entry?")) return;
    try {
      const fd = new FormData();
      fd.append("action", "delete-guestbook");
      fd.append("id", id);
      await axios.post("/api/admin", fd);
      showToast("Entry deleted!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to delete", "error");
    }
  };

  if (loading) return <div className="text-center py-20 font-black text-[#DAADB0]">Loading Admin Data...</div>;
  if (!token) return <div className="text-center py-20 font-black text-[#DAADB0]">Unauthorized. Please login.</div>;

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <WindowBox title="Admin Dashboard 👑">
        <div className="p-6">
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "orders" ? "bg-[#DAADB0] text-white border-[#DAADB0]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <PackageOpen size={16} /> Manage Orders
            </button>
            <button 
              onClick={() => setActiveTab("products")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "products" ? "bg-[#C0DBB8] text-white border-[#C0DBB8]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <PackagePlus size={16} /> Manage Products
            </button>
            <button 
              onClick={() => setActiveTab("categories")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "categories" ? "bg-[#E0BBE4] text-white border-[#E0BBE4]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <FolderPlus size={16} /> Manage Categories
            </button>
            <button 
              onClick={() => setActiveTab("guestbook")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "guestbook" ? "bg-[#FEF08A] text-stone-600 border-[#FEF08A]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <BookOpen size={16} /> Manage Guestbook
            </button>
          </div>

          {activeTab === "orders" && (
            <div className="space-y-4">
              {orders.length === 0 ? <p className="text-stone-400 font-bold">No orders found.</p> : null}
              {orders.map(order => (
                <div key={order._id} className="bg-white border-2 border-dashed border-[#F4E9E7] p-4 rounded-xl flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase">Order #{order._id}</p>
                    <p className="font-bold text-[#DAADB0] mb-2">{new Date(order.date).toLocaleString()}</p>
                    <p className="text-sm font-black text-stone-600 mb-1">{order.amount} QR</p>
                    <div className="text-xs text-stone-500">
                      <p><b>Customer:</b> {order.address.firstName} {order.address.lastName}</p>
                      <p><b>Email:</b> {order.address.email}</p>
                      <p><b>Phone:</b> {order.address.phone}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    <label className="text-xs font-bold text-[#DAADB0]">Update Status</label>
                    <select 
                      value={order.status || "Processing"} 
                      onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                      className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none px-3 py-2 rounded-md text-sm font-bold text-stone-600 focus:border-[#DAADB0]"
                    >
                      <option value="Processing">Processing</option>
                      <option value="Packaged">Packaged</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "categories" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-[#E0BBE4] text-lg">Product Categories</h3>
              </div>
              <form onSubmit={handleAddCategory} className="flex gap-4 mb-6">
                <input required placeholder="New Category Name" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} className="flex-1 bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#E0BBE4]" />
                <button type="submit" className="bg-[#E0BBE4] text-white px-4 py-2 rounded-lg font-bold shadow-[2px_2px_0px_#DAADB0]">Add</button>
              </form>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map(cat => (
                  <div key={cat._id} className="bg-white border-2 border-[#F4E9E7] p-3 rounded-lg flex items-center justify-between">
                    <span className="text-sm font-bold text-stone-600">{cat.name}</span>
                    <button onClick={() => handleDeleteCategory(cat._id)} className="text-red-300 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-[#C0DBB8] text-lg">Store Inventory</h3>
                <button 
                  onClick={() => {
                    setEditingProduct(null);
                    setShowAddProduct(!showAddProduct);
                  }}
                  className="bg-[#C0DBB8] text-white px-4 py-2 rounded-lg font-bold text-sm shadow-[2px_2px_0px_#DAADB0] active:translate-y-[1px] active:shadow-none"
                >
                  {showAddProduct ? "Close Form" : "+ Add Product"}
                </button>
              </div>

              {showAddProduct && (
                <form onSubmit={handleAddProduct} className="bg-[#F4E9E7]/30 border-2 border-dashed border-[#DAADB0] p-4 rounded-xl mb-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input name="name" required placeholder="Product Name" defaultValue={editingProduct?.name || ""} className="w-full bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]" />
                    <input name="price" required type="number" placeholder="Price (QR)" defaultValue={editingProduct?.price || ""} className="w-full bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]" />
                  </div>
                  
                  <textarea name="description" required placeholder="Product Description" defaultValue={editingProduct?.description || ""} className="w-full bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0] min-h-[80px]" />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <select name="category" required defaultValue={editingProduct?.category || ""} className="w-full bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]">
                      <option value="" disabled>Select Category</option>
                      {categories.map(cat => (
                        <option key={cat._id} value={cat.name}>{cat.name}</option>
                      ))}
                    </select>
                    
                    <div className="w-full bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0] flex items-center gap-2">
                      <ImageIcon size={16} className="text-stone-400" />
                      <input type="file" multiple accept="image/*" className="w-full text-xs" />
                    </div>
                  </div>
                  
                  <p className="text-xs text-stone-400 italic mb-2">Note: You can select up to 5 images. The first image will be the main thumbnail. (Leave blank if editing and you don't want to change images).</p>
                  
                  <button type="submit" className="bg-[#DAADB0] text-white px-6 py-2 rounded-lg font-bold shadow-[2px_2px_0px_#C0DBB8] w-full mt-2 text-sm">
                    {editingProduct ? "Save Changes" : "Save Product"}
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(prod => (
                  <div key={prod._id} className="bg-white border-2 border-[#F4E9E7] p-4 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#F4E9E7]/50 rounded-md flex items-center justify-center text-xl overflow-hidden">
                        {prod.image && prod.image.startsWith('http') ? <img src={prod.image} className="w-full h-full object-cover" /> : prod.image || "📦"}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-stone-600 line-clamp-1">{prod.name}</p>
                        <p className="text-xs text-[#DAADB0] font-black">{prod.price} QR</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => {
                          setEditingProduct(prod);
                          setShowAddProduct(true);
                        }} 
                        className="p-2 text-[#DAADB0] hover:text-[#C0DBB8] hover:bg-[#F4E9E7]/50 rounded-md transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDeleteProduct(prod._id)} className="p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "guestbook" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-[#FEF08A] text-lg drop-shadow-[1px_1px_0px_#DAADB0]">Guestbook Entries</h3>
              </div>
              <div className="space-y-4">
                {guestbookEntries.length === 0 ? <p className="text-stone-400 font-bold">No guestbook entries found.</p> : null}
                {guestbookEntries.map(entry => (
                  <div key={entry._id} className="bg-[#FEF9C3]/40 border border-[#FEF08A] p-4 rounded-xl flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-xs font-bold text-[#DAADB0] mb-1">{entry.name} <span className="text-stone-400 font-normal ml-2">{new Date(entry.date).toLocaleString()}</span></p>
                      <p className="text-sm font-medium text-stone-600 italic">"{entry.message}"</p>
                    </div>
                    <button onClick={() => handleDeleteGuestbook(entry._id)} className="p-2 text-red-300 hover:text-white hover:bg-red-400 rounded-md transition-colors flex-shrink-0">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </WindowBox>
    </div>
  );
}
