"use client";

import { useState, useEffect, useContext, useRef } from "react";
import { AppContext } from "@/context/AppContext";
import { getAllOrdersApi, updateOrderStatusApi, fetchProducts } from "@/lib/api";
import { WindowBox } from "@/components/WindowBox";
import { useToast } from "@/context/ToastContext";
import { PackageOpen, PackagePlus, Edit2, Trash2, FolderPlus, Image as ImageIcon, BookOpen, Settings, Users, Palette, LogOut, Lock, Plus, PlusCircle, X, MessageSquareHeart, Star, Heart } from "lucide-react";
import axios from "axios";
import dynamic from "next/dynamic";

const MapPicker = dynamic(() => import('@/components/MapPicker'), { ssr: false });

export default function AdminDashboard() {
  const { token } = useContext(AppContext)!;
  const { showToast } = useToast();

  // Admin Auth
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Admins
  const [adminList, setAdminList] = useState<any[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");

  const [activeTab, setActiveTab] = useState<"orders" | "products" | "categories" | "reviews" | "guestbook" | "services" | "requests" | "messages" | "settings" | "admins" | "portfolio">("orders");
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [productReviews, setProductReviews] = useState<any[]>([]);
  const [guestbookEntries, setGuestbookEntries] = useState<any[]>([]);
  const [commissionServices, setCommissionServices] = useState<any[]>([]);
  const [commissionRequests, setCommissionRequests] = useState<any[]>([]);
  const [contactMessages, setContactMessages] = useState<any[]>([]);
  const [artistLocation, setArtistLocation] = useState<{lat: number, lng: number, textAddress?: string} | null>(null);
  const [portfolioProjects, setPortfolioProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Load adminToken from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("adminToken");
    if (stored) setAdminToken(stored);
    else setLoading(false);
  }, []);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    try {
      const fd = new FormData();
      fd.append("action", "login");
      fd.append("email", loginEmail);
      fd.append("password", loginPassword);
      const res = await axios.post<any>("/api/admin", fd);
      if (res.data.success) {
        localStorage.setItem("adminToken", res.data.token);
        setAdminToken(res.data.token);
        showToast("Welcome back, Admin!", "success");
      } else {
        showToast(res.data.message || "Invalid credentials", "error");
      }
    } catch {
      showToast("Login failed", "error");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("adminToken");
    setAdminToken(null);
  };

  // Product Form State (Controlled)
  const productFormRef = useRef<HTMLDivElement>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [hasColors, setHasColors] = useState(false);
  const [colorVariants, setColorVariants] = useState<Array<{ name: string; image: string; colorCode?: string; file?: File; previewUrl?: string }>>([]);
  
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
      if (catRes.data.success) setCategories(catRes.data.data);
      
      const gbRes = await axios.get<any>("/api/guestbookRoute");
      if (gbRes.data.success) setGuestbookEntries(gbRes.data.data);

      const servicesRes = await axios.post<any>("/api/commissionServiceRoute", { action: "get-all" });
      if (servicesRes.data.success) setCommissionServices(servicesRes.data.data);

      const requestsRes = await axios.get<any>("/api/commissionRequestRoute");
      if (requestsRes.data.success) setCommissionRequests(requestsRes.data.data);

      const msgsRes = await axios.get<any>("/api/contactMessageRoute");
      if (msgsRes.data.success) setContactMessages(msgsRes.data.data);

      const portFd = new FormData();
      portFd.append("action", "all-portfolio");
      const portRes = await axios.post<any>("/api/admin", portFd);
      if (portRes.data.success) setPortfolioProjects(portRes.data.projects);

      const revFd = new FormData();
      revFd.append("action", "all-reviews");
      const revRes = await axios.post<any>("/api/admin", revFd);
      if (revRes.data.success) setProductReviews(revRes.data.reviews || []);

      const settingsRes = await axios.get<any>("/api/settingsRoute?key=artistLocation");
      if (settingsRes.data.success && settingsRes.data.data) setArtistLocation(settingsRes.data.data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const fetchAdmins = async () => {
    if (!adminToken) return;
    try {
      const fd = new FormData();
      fd.append("action", "list-admins");
      const res = await axios.post<any>("/api/admin", fd, { headers: { Authorization: `Bearer ${adminToken}` } });
      if (res.data.success) setAdminList(res.data.data);
    } catch {}
  };

  useEffect(() => {
    if (adminToken) {
      fetchAdminData();
      fetchAdmins();
    }
  }, [adminToken]);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("action", "create-admin");
      fd.append("email", newAdminEmail);
      fd.append("password", newAdminPassword);
      const res = await axios.post<any>("/api/admin", fd, { headers: { Authorization: `Bearer ${adminToken}` } });
      if (res.data.success) {
        showToast("Admin created!", "success");
        setNewAdminEmail(""); setNewAdminPassword("");
        fetchAdmins();
      } else showToast(res.data.message, "error");
    } catch { showToast("Failed to create admin", "error"); }
  };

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

  const handleDeleteReview = async (id: string) => {
    if (!confirm("Are you sure you want to delete this customer review?")) return;
    try {
      const fd = new FormData();
      fd.append("action", "delete-review");
      fd.append("id", id);
      const res = await axios.post<any>("/api/admin", fd);
      if (res.data.success) {
        showToast("Review deleted!", "success");
        fetchAdminData();
      } else {
        showToast(res.data.message || "Failed to delete review", "error");
      }
    } catch (e) {
      showToast("Failed to delete review", "error");
    }
  };

  const handleAddVariant = () => {
    setColorVariants((prev) => [...prev, { name: "", image: "", colorCode: "#DAADB0" }]);
  };

  const handleRemoveVariant = (index: number) => {
    setColorVariants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVariantChange = (index: number, field: string, value: any) => {
    setColorVariants((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleVariantFileChange = (index: number, file: File | null) => {
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setColorVariants((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], file, previewUrl };
      return updated;
    });
  };

  const startEditProduct = (prod: any) => {
    setEditingProduct(prod);
    setProductName(prod.name || "");
    setProductPrice(prod.price !== undefined ? String(prod.price) : "");
    setProductDescription(prod.description || "");
    setProductCategory(prod.category || "");
    setExistingImages((prod.images && prod.images.length > 0) ? prod.images : (prod.image ? [prod.image] : []));
    setHasColors(!!prod.hasColors || (Array.isArray(prod.colors) && prod.colors.length > 0));
    setColorVariants(Array.isArray(prod.colors) ? prod.colors.map((c: any) => ({ name: c.name, image: c.image, colorCode: c.colorCode || "#DAADB0" })) : []);
    setShowAddProduct(true);

    setTimeout(() => {
      productFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const startAddProduct = () => {
    setEditingProduct(null);
    setProductName("");
    setProductPrice("");
    setProductDescription("");
    setProductCategory(categories[0]?.name || "");
    setExistingImages([]);
    setHasColors(false);
    setColorVariants([]);
    setShowAddProduct(true);

    setTimeout(() => {
      productFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const closeProductForm = () => {
    setShowAddProduct(false);
    setEditingProduct(null);
    setProductName("");
    setProductPrice("");
    setProductDescription("");
    setProductCategory("");
    setExistingImages([]);
    setHasColors(false);
    setColorVariants([]);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = e.target as HTMLFormElement;

      if (!productName.trim() || !productPrice || !productDescription.trim() || !productCategory) {
        showToast("Please fill in all required fields", "error");
        setLoading(false);
        return;
      }

      // Handle color variants uploads if enabled
      let finalColors: Array<{ name: string; image: string; colorCode?: string }> = [];
      if (hasColors) {
        if (colorVariants.length === 0) {
          showToast("Please add at least one color variant or disable color variants", "error");
          setLoading(false);
          return;
        }

        for (let i = 0; i < colorVariants.length; i++) {
          const variant = colorVariants[i];
          if (!variant.name.trim()) {
            showToast(`Color name is required for variant #${i + 1}`, "error");
            setLoading(false);
            return;
          }

          let variantImageUrl = variant.image;
          if (variant.file) {
            const imgForm = new FormData();
            imgForm.append("file", variant.file);
            const uploadRes = await axios.post<any>("/api/uploadRoute", imgForm);
            if (uploadRes.data.success && uploadRes.data.url) {
              variantImageUrl = uploadRes.data.url;
            } else {
              showToast(`Failed to upload image for color variant: ${variant.name}`, "error");
              setLoading(false);
              return;
            }
          }

          if (!variantImageUrl) {
            showToast(`Image is required for color variant: ${variant.name}`, "error");
            setLoading(false);
            return;
          }

          finalColors.push({
            name: variant.name.trim(),
            image: variantImageUrl,
            colorCode: variant.colorCode || "#DAADB0",
          });
        }
      }
      
      // Upload general product images one-by-one to stay within Vercel's 4.5MB body limit
      const fileInput = form.querySelector('input[type="file"]:not([data-variant-file])') as HTMLInputElement;
      const uploadedUrls: string[] = [];
      if (fileInput && fileInput.files && fileInput.files.length > 0) {
        const files = Array.from(fileInput.files).slice(0, 5);
        for (const file of files) {
          const imgForm = new FormData();
          imgForm.append("file", file);
          const uploadRes = await axios.post<any>("/api/uploadRoute", imgForm);
          if (uploadRes.data.success && uploadRes.data.url) {
            uploadedUrls.push(uploadRes.data.url);
          }
        }
      }

      // Explicitly construct payload to prevent missing/mismatched fields
      const formData = new FormData();
      formData.append("name", productName.trim());
      formData.append("price", String(Number(productPrice)));
      formData.append("description", productDescription.trim());
      formData.append("category", productCategory);
      formData.append("hasColors", hasColors ? "true" : "false");
      formData.append("colors", JSON.stringify(finalColors));

      if (editingProduct) {
        formData.append("action", "change-detail");
        formData.append("_id", editingProduct._id);
        if (uploadedUrls.length > 0) {
          formData.append("imageUrls", JSON.stringify(uploadedUrls));
        } else {
          formData.append("imageUrls", JSON.stringify(existingImages));
        }
      } else {
        formData.append("action", "add-product");
        formData.append("imageUrls", JSON.stringify(uploadedUrls));
      }

      const res = await axios.post<any>("/api/admin", formData);
      if (res.data.success) {
        showToast(`Product ${editingProduct ? "updated" : "added"} successfully!`, "success");
        closeProductForm();
        fetchAdminData();
      } else {
        showToast(res.data.message || "Failed to save product", "error");
      }
    } catch (e: any) {
      showToast(e?.response?.data?.message || "Failed to save product", "error");
    } finally {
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

  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = {
      action: "add-service",
      name: formData.get("name"),
      price: formData.get("price"),
      time: formData.get("time"),
      description: formData.get("description"),
      emoji: formData.get("emoji")
    };
    try {
      await axios.post("/api/commissionServiceRoute", data);
      showToast("Service added!", "success");
      form.reset();
      fetchAdminData();
    } catch {
      showToast("Error adding service", "error");
    }
  };

  const [showAddPortfolio, setShowAddPortfolio] = useState(false);
  const [editingPortfolio, setEditingPortfolio] = useState<any>(null);
  const [videoLinks, setVideoLinks] = useState<{link: string, videoDescription: string}[]>([]);
  const [subVideoLinks, setSubVideoLinks] = useState<{link: string, videoDescription: string}[]>([]);

  const handleAddPortfolioProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = e.target as HTMLFormElement;
      
      // Upload portfolio image individually to stay within Vercel's body limit
      const fileInput = form.querySelector('input[name="projectImage"]') as HTMLInputElement;
      let uploadedImageUrl = "";
      if (fileInput && fileInput.files && fileInput.files.length > 0) {
        const imgForm = new FormData();
        imgForm.append("file", fileInput.files[0]);
        const uploadRes = await axios.post<any>("/api/uploadRoute", imgForm);
        if (uploadRes.data.success && uploadRes.data.url) {
          uploadedImageUrl = uploadRes.data.url;
        }
      }

      const formData = new FormData(form);
      
      if (editingPortfolio) {
        formData.append("action", "edit-portfolio");
        formData.append("_id", editingPortfolio._id);
      } else {
        formData.append("action", "add-portfolio");
      }
      formData.append("videoLink", JSON.stringify(videoLinks));
      formData.append("subVideoLink", JSON.stringify(subVideoLinks));

      // Replace the file with the uploaded URL
      if (uploadedImageUrl) {
        formData.delete("projectImage");
        formData.append("projectImageUrl", uploadedImageUrl);
      }

      await axios.post("/api/admin", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      
      showToast(`Project ${editingPortfolio ? "updated" : "added"}!`, "success");
      setShowAddPortfolio(false);
      setEditingPortfolio(null);
      setVideoLinks([]);
      setSubVideoLinks([]);
      fetchAdminData();
    } catch (e: any) {
      showToast(e?.response?.data?.message || "Failed to save project", "error");
      setLoading(false);
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const fd = new FormData();
      fd.append("action", "delete-portfolio");
      fd.append("id", id);
      await axios.post("/api/admin", fd);
      showToast("Project deleted!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to delete", "error");
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try {
      await axios.post("/api/commissionServiceRoute", { action: "delete", id });
      showToast("Service deleted!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to delete service", "error");
    }
  };

  const handleRequestStatus = async (id: string, status: string) => {
    try {
      await axios.post("/api/commissionRequestRoute", { action: "update-status", id, status });
      showToast("Status updated!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to update status", "error");
    }
  };

  const handleMessageReply = async (id: string) => {
    const replyText = prompt("Enter your reply (will be emailed to the user):");
    if (!replyText) return;
    try {
      await axios.post("/api/contactMessageRoute", { action: "reply", id, replyText });
      showToast("Reply sent!", "success");
      fetchAdminData();
    } catch (e) {
      showToast("Failed to send reply", "error");
    }
  };

  const handleSaveLocation = async () => {
    if (!artistLocation) return;
    try {
      await axios.post("/api/settingsRoute", { key: "artistLocation", value: artistLocation });
      showToast("Location saved successfully!", "success");
    } catch (e) {
      showToast("Failed to save location", "error");
    }
  };

  // Admin Login Gate
  if (!adminToken) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="bg-white border-2 border-dashed border-[#DAADB0] rounded-2xl p-8 w-full max-w-sm shadow-[6px_6px_0px_#F4E9E7]">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-[#F4E9E7] rounded-full flex items-center justify-center mx-auto mb-3">
              <Lock size={28} className="text-[#DAADB0]" />
            </div>
            <h2 className="text-2xl font-black text-[#DAADB0]">Admin Login</h2>
            <p className="text-xs text-stone-400 mt-1">This area is restricted to authorized admins only.</p>
          </div>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#DAADB0] mb-1">Email</label>
              <input required type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2.5 rounded-md text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#DAADB0] mb-1">Password</label>
              <input required type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] outline-none focus:border-[#DAADB0] px-3 py-2.5 rounded-md text-sm" />
            </div>
            <button type="submit" disabled={loginLoading}
              className="w-full bg-[#DAADB0] text-white py-2.5 rounded-lg font-bold shadow-[3px_3px_0px_#C0DBB8] hover:bg-[#C8959A] transition-all disabled:opacity-60">
              {loginLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loading) return <div className="text-center py-20 font-black text-[#DAADB0]">Loading Admin Data...</div>;

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <WindowBox title="Admin Dashboard">
        <div className="p-6">
          <div className="flex flex-wrap gap-4 mb-8">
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
              onClick={() => setActiveTab("reviews")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "reviews" ? "bg-[#DAADB0] text-white border-[#DAADB0]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <MessageSquareHeart size={16} /> Product Reviews
            </button>
            <button 
              onClick={() => setActiveTab("guestbook")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "guestbook" ? "bg-[#FEF08A] text-stone-600 border-[#FEF08A]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <BookOpen size={16} /> Manage Guestbook
            </button>
            <button 
              onClick={() => setActiveTab("services")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "services" ? "bg-[#93C5FD] text-white border-[#93C5FD]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              Commission Services
            </button>
            <button 
              onClick={() => setActiveTab("requests")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "requests" ? "bg-[#FCA5A5] text-white border-[#FCA5A5]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              Commission Requests
            </button>
            <button 
              onClick={() => setActiveTab("messages")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "messages" ? "bg-[#FDE047] text-stone-600 border-[#FDE047]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              Messages
            </button>
            <button 
              onClick={() => setActiveTab("portfolio")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "portfolio" ? "bg-[#DAADB0] text-white border-[#DAADB0]" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <Palette size={16} /> Portfolio
            </button>
            <button 
              onClick={() => setActiveTab("settings")}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "settings" ? "bg-stone-300 text-stone-700 border-stone-300" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <Settings size={16} /> Settings
            </button>
            <button 
              onClick={() => { setActiveTab("admins"); fetchAdmins(); }}
              className={`px-4 py-2 font-bold rounded-lg border-2 transition-colors flex items-center gap-2 ${activeTab === "admins" ? "bg-stone-700 text-white border-stone-700" : "bg-white text-stone-400 border-[#F4E9E7]"}`}
            >
              <Users size={16} /> Admins
            </button>
            <button onClick={handleAdminLogout} className="px-4 py-2 font-bold rounded-lg border-2 border-red-100 text-red-300 hover:bg-red-50 transition-colors flex items-center gap-2 ml-auto">
              <LogOut size={16} /> Logout
            </button>
          </div>

          {activeTab === "orders" && (
            <div className="space-y-4">
              {orders.length === 0 ? <p className="text-stone-400 font-bold">No orders found.</p> : null}
              {orders.map(order => (
                <div key={order._id} className="bg-white border-2 border-dashed border-[#F4E9E7] p-4 rounded-xl flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-xs font-bold text-stone-400 uppercase">Order #{order._id}</p>
                    <p className="font-bold text-[#DAADB0] mb-2">{new Date(order.date).toLocaleString()}</p>
                    <p className="text-sm font-black text-stone-600 mb-1">{order.amount} QR</p>
                    <div className="text-xs text-stone-500 mb-3">
                      <p><b>Customer:</b> {order.address.firstName} {order.address.lastName}</p>
                      <p><b>Email:</b> {order.address.email}</p>
                      <p><b>Phone:</b> {order.address.phone}</p>
                      {order.address.deliveryMode === 'pickup' ? (
                        <p className="mt-2 text-[#C0DBB8] font-bold bg-[#C0DBB8]/10 inline-block px-2 py-1 rounded">Pickup Requested</p>
                      ) : (
                        <p className="mt-2 text-stone-500 text-xs"><b>Delivery Address:</b> {order.address.fullAddress}</p>
                      )}
                    </div>

                    {order.items && order.items.length > 0 && (
                      <div className="pt-2 border-t border-dashed border-[#F4E9E7]">
                        <p className="text-[11px] font-bold text-stone-400 uppercase mb-1.5">Ordered Items:</p>
                        <div className="flex flex-wrap gap-2">
                          {order.items.map((item: any, idx: number) => {
                            const prod = products.find(p => p._id === item.product);
                            return (
                              <div key={idx} className="bg-[#F4E9E7]/40 border border-[#F4E9E7] px-2.5 py-1 rounded-md text-xs text-stone-600 flex items-center gap-1.5">
                                <span className="font-bold">{prod?.name || "Product"}</span>
                                <span className="text-stone-400 text-[10px]">x{item.quantity}</span>
                                {item.color && (
                                  <span className="bg-[#DAADB0] text-white text-[10px] font-black px-1.5 py-0.5 rounded-full flex items-center gap-1">
                                    🎨 {item.color}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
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
                      <option value="Ready for pickup">Ready for pickup</option>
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
                    if (showAddProduct && !editingProduct) {
                      closeProductForm();
                    } else {
                      startAddProduct();
                    }
                  }}
                  className="bg-[#C0DBB8] text-white px-4 py-2 rounded-lg font-bold text-sm shadow-[2px_2px_0px_#DAADB0] active:translate-y-[1px] active:shadow-none cursor-pointer"
                >
                  {showAddProduct ? "Close Form" : "+ Add Product"}
                </button>
              </div>

              {showAddProduct && (
                <div ref={productFormRef} className="scroll-mt-6">
                  <form onSubmit={handleAddProduct} className="bg-[#F4E9E7]/30 border-2 border-dashed border-[#DAADB0] p-5 rounded-xl mb-6 space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-dashed border-[#DAADB0]">
                      <div>
                        <h4 className="font-black text-[#DAADB0] text-base">
                          {editingProduct ? `✏️ Edit Product: ${editingProduct.name}` : "✨ Create New Product"}
                        </h4>
                        {editingProduct && (
                          <p className="text-[11px] text-stone-400 font-bold">Product ID: {editingProduct._id}</p>
                        )}
                      </div>
                      <button 
                        type="button" 
                        onClick={closeProductForm}
                        className="text-xs font-bold text-stone-400 hover:text-[#DAADB0] p-1"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">Product Name *</label>
                        <input 
                          name="name" 
                          required 
                          placeholder="e.g. Handmade Crochet Bunny" 
                          value={productName} 
                          onChange={(e) => setProductName(e.target.value)} 
                          className="w-full bg-white border border-[#F4E9E7] p-2.5 rounded-md text-sm outline-none focus:border-[#DAADB0] font-bold text-stone-700" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">Price (QR) *</label>
                        <input 
                          name="price" 
                          required 
                          type="number" 
                          placeholder="e.g. 120" 
                          value={productPrice} 
                          onChange={(e) => setProductPrice(e.target.value)} 
                          className="w-full bg-white border border-[#F4E9E7] p-2.5 rounded-md text-sm outline-none focus:border-[#DAADB0] font-bold text-stone-700" 
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-[#DAADB0] mb-1">Description *</label>
                      <textarea 
                        name="description" 
                        required 
                        placeholder="Product Description..." 
                        value={productDescription} 
                        onChange={(e) => setProductDescription(e.target.value)} 
                        className="w-full bg-white border border-[#F4E9E7] p-2.5 rounded-md text-sm outline-none focus:border-[#DAADB0] min-h-[80px] text-stone-600" 
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">Category *</label>
                        <select 
                          name="category" 
                          required 
                          value={productCategory} 
                          onChange={(e) => setProductCategory(e.target.value)} 
                          className="w-full bg-white border border-[#F4E9E7] p-2.5 rounded-md text-sm outline-none focus:border-[#DAADB0] font-bold text-stone-700"
                        >
                          <option value="" disabled>Select Category</option>
                          {categories.map(cat => (
                            <option key={cat._id} value={cat.name}>{cat.name}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-xs font-bold text-[#DAADB0] mb-1">
                          {editingProduct ? "Upload New General Images (optional)" : "General Gallery Images (up to 5)"}
                        </label>
                        <div className="w-full bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0] flex items-center gap-2">
                          <ImageIcon size={16} className="text-stone-400" />
                          <input type="file" multiple accept="image/*" className="w-full text-xs" />
                        </div>
                      </div>
                    </div>

                    {/* Show existing images if editing */}
                    {editingProduct && existingImages.length > 0 && (
                      <div className="bg-white p-3 rounded-lg border border-[#F4E9E7]">
                        <p className="text-[11px] font-bold text-stone-400 uppercase mb-2">Current General Images:</p>
                        <div className="flex flex-wrap gap-2">
                          {existingImages.map((img, idx) => (
                            <div key={idx} className="w-14 h-14 rounded-md border border-[#F4E9E7] overflow-hidden bg-[#F4E9E7]/30">
                              <img src={img} alt="" className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] text-stone-400 italic mt-1.5">Leave the image file picker empty above if you wish to keep these current images.</p>
                      </div>
                    )}

                    {/* COLOR VARIANTS SECTION */}
                    <div className="bg-white border-2 border-dashed border-[#F4E9E7] rounded-xl p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-[#DAADB0]/10 flex items-center justify-center text-[#DAADB0]">
                            <Palette size={18} />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-stone-700">Enable Color Variants</p>
                            <p className="text-[11px] text-stone-400">Toggle ON to add specific colors and dedicated preview images</p>
                          </div>
                        </div>

                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={hasColors} 
                            onChange={(e) => {
                              const enabled = e.target.checked;
                              setHasColors(enabled);
                              if (enabled && colorVariants.length === 0) {
                                setColorVariants([{ name: "", image: "", colorCode: "#DAADB0" }]);
                              }
                            }} 
                            className="sr-only peer" 
                          />
                          <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#DAADB0]"></div>
                        </label>
                      </div>

                      {hasColors && (
                        <div className="pt-3 border-t border-dashed border-[#F4E9E7] space-y-3">
                          <div className="space-y-3">
                            {colorVariants.map((variant, idx) => (
                              <div key={idx} className="bg-[#F4E9E7]/30 border border-[#F4E9E7] p-3 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                {/* Color Swatch Dot Picker */}
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] font-bold text-stone-400">#{idx + 1}</span>
                                  <input 
                                    type="color" 
                                    value={variant.colorCode || "#DAADB0"} 
                                    onChange={(e) => handleVariantChange(idx, "colorCode", e.target.value)}
                                    className="w-8 h-8 rounded-full border border-stone-200 cursor-pointer overflow-hidden p-0 bg-transparent shrink-0"
                                    title="Choose color preview swatch"
                                  />
                                </div>

                                {/* Color Name */}
                                <div className="flex-1 w-full">
                                  <input 
                                    type="text" 
                                    placeholder="Color Name (e.g. Red, Sky Blue)" 
                                    value={variant.name} 
                                    onChange={(e) => handleVariantChange(idx, "name", e.target.value)}
                                    className="w-full bg-white border border-[#F4E9E7] px-3 py-1.5 rounded-md text-xs font-bold text-stone-600 outline-none focus:border-[#DAADB0]" 
                                  />
                                </div>

                                {/* Dedicated Variant Image */}
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                  {(variant.previewUrl || variant.image) ? (
                                    <div className="flex items-center gap-2">
                                      <div className="w-9 h-9 rounded-md border border-[#DAADB0] overflow-hidden bg-white shrink-0">
                                        <img src={variant.previewUrl || variant.image} alt={variant.name} className="w-full h-full object-cover" />
                                      </div>
                                      <label className="text-[11px] font-bold text-[#DAADB0] hover:underline cursor-pointer bg-white px-2 py-1 rounded border border-[#F4E9E7]">
                                        Change
                                        <input 
                                          type="file" 
                                          data-variant-file="true"
                                          accept="image/*" 
                                          className="sr-only" 
                                          onChange={(e) => handleVariantFileChange(idx, e.target.files?.[0] || null)} 
                                        />
                                      </label>
                                    </div>
                                  ) : (
                                    <label className="flex items-center gap-1 text-[11px] font-bold text-[#DAADB0] hover:text-[#C8959A] bg-white border border-dashed border-[#DAADB0] px-3 py-1.5 rounded-md cursor-pointer transition-colors shrink-0">
                                      <ImageIcon size={14} /> Upload Color Image
                                      <input 
                                        type="file" 
                                        data-variant-file="true"
                                        accept="image/*" 
                                        className="sr-only" 
                                        onChange={(e) => handleVariantFileChange(idx, e.target.files?.[0] || null)} 
                                      />
                                    </label>
                                  )}

                                  <button 
                                    type="button" 
                                    onClick={() => handleRemoveVariant(idx)} 
                                    className="p-1.5 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors ml-auto sm:ml-0 cursor-pointer"
                                    title="Remove color variant"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          <button 
                            type="button" 
                            onClick={handleAddVariant} 
                            className="flex items-center gap-1.5 text-xs font-bold text-[#C0DBB8] hover:text-[#A8C89E] bg-white border-2 border-dashed border-[#C0DBB8] px-4 py-2 rounded-lg transition-colors cursor-pointer"
                          >
                            <Plus size={14} /> Add Another Color Variant
                          </button>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-3 pt-2">
                      <button 
                        type="submit" 
                        className="flex-1 bg-[#DAADB0] text-white px-6 py-2.5 rounded-lg font-bold shadow-[2px_2px_0px_#C0DBB8] text-sm hover:bg-[#C8959A] transition-all cursor-pointer"
                      >
                        {editingProduct ? "Save Changes" : "Save Product"}
                      </button>
                      <button 
                        type="button" 
                        onClick={closeProductForm} 
                        className="bg-stone-200 text-stone-600 px-5 py-2.5 rounded-lg font-bold hover:bg-stone-300 transition-colors text-sm cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(prod => (
                  <div key={prod._id} className="bg-white border-2 border-[#F4E9E7] p-4 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#F4E9E7]/50 rounded-md flex items-center justify-center text-xl overflow-hidden shrink-0 border border-[#F4E9E7]">
                        {prod.image && prod.image.startsWith('http') ? <img src={prod.image} className="w-full h-full object-cover" /> : prod.image || "📦"}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-stone-600 line-clamp-1">{prod.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-xs text-[#DAADB0] font-black">{prod.price} QR</p>
                          {prod.hasColors && prod.colors && prod.colors.length > 0 && (
                            <span className="text-[10px] bg-[#E0BBE4]/30 text-[#8B5CF6] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                              🎨 {prod.colors.length} {prod.colors.length === 1 ? "color" : "colors"}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button 
                        onClick={() => startEditProduct(prod)} 
                        className="p-2 text-[#DAADB0] hover:text-[#C0DBB8] hover:bg-[#F4E9E7]/50 rounded-md transition-colors cursor-pointer"
                        title="Edit product"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDeleteProduct(prod._id)} className="p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer" title="Delete product">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-black text-[#DAADB0] text-lg">Product Reviews & Comments</h3>
                  <p className="text-xs text-stone-400 font-bold">Total: {productReviews.length} reviews across all products</p>
                </div>
              </div>

              <div className="space-y-4">
                {productReviews.length === 0 ? (
                  <p className="text-stone-400 font-bold text-center py-12">No customer reviews found.</p>
                ) : (
                  productReviews.map((rev) => (
                    <div
                      key={rev._id}
                      className="bg-white border-2 border-[#F4E9E7] p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start gap-4 shadow-sm"
                    >
                      {/* Left: Product & Reviewer info */}
                      <div className="flex-1 space-y-2">
                        {/* Product reference */}
                        {rev.productId && (
                          <div className="flex items-center gap-2 bg-[#F4E9E7]/40 px-3 py-1.5 rounded-lg w-fit border border-[#F4E9E7]">
                            {rev.productId.image && (
                              <div className="w-6 h-6 rounded overflow-hidden bg-white shrink-0 border border-[#F4E9E7]">
                                <img src={rev.productId.image} alt="" className="w-full h-full object-cover" />
                              </div>
                            )}
                            <span className="text-xs font-bold text-[#DAADB0]">{rev.productId.name}</span>
                            <span className="text-[10px] text-stone-400 font-bold">({rev.productId.price} QR)</span>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <span className="font-black text-stone-700 text-sm">{rev.userName}</span>
                          {rev.userEmail && (
                            <span className="text-xs text-stone-400 font-medium">({rev.userEmail})</span>
                          )}
                          <span className="text-xs text-stone-300">•</span>
                          <span className="text-xs text-stone-400 font-bold">
                            {new Date(rev.date).toLocaleString()}
                          </span>
                        </div>

                        {/* Stars */}
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              size={14}
                              className={s <= rev.rating ? "fill-[#FEF08A] text-[#DAADB0]" : "text-stone-200"}
                            />
                          ))}
                          <span className="text-xs font-bold text-[#DAADB0] ml-1.5">{rev.rating} / 5</span>
                        </div>

                        <p className="text-sm text-stone-600 whitespace-pre-wrap font-medium">{rev.comment}</p>

                        {/* Attached customer photo */}
                        {rev.image && (
                          <div className="mt-2">
                            <p className="text-[10px] font-bold text-stone-400 uppercase mb-1">Attached Photo:</p>
                            <a href={rev.image} target="_blank" rel="noopener noreferrer" className="inline-block">
                              <img
                                src={rev.image}
                                alt="Customer review"
                                className="w-20 h-20 rounded-xl border-2 border-[#DAADB0] object-cover hover:scale-105 transition-transform"
                              />
                            </a>
                          </div>
                        )}

                        <div className="flex items-center gap-2 pt-1 text-xs text-stone-400 font-bold">
                          <span className="flex items-center gap-1 text-[#DAADB0]">
                            <Heart size={12} className="fill-[#DAADB0]" /> {rev.likes || 0} likes
                          </span>
                        </div>
                      </div>

                      {/* Delete action */}
                      <button
                        onClick={() => handleDeleteReview(rev._id)}
                        className="p-2.5 text-red-300 hover:text-white hover:bg-red-400 rounded-xl transition-colors shrink-0 cursor-pointer self-start"
                        title="Delete Review"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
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

          {activeTab === "services" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-[#93C5FD] text-lg drop-shadow-[1px_1px_0px_#DAADB0]">Commission Services</h3>
              </div>
              
              <form onSubmit={handleServiceSubmit} className="bg-blue-50 border-2 border-dashed border-blue-200 p-4 rounded-xl mb-6 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <input name="emoji" placeholder="Emoji (e.g. 🎨)" defaultValue="🎨" className="w-full bg-white border border-blue-100 p-2 rounded-md text-sm outline-none" />
                  <input name="name" required placeholder="Service Name" className="w-full bg-white border border-blue-100 p-2 rounded-md text-sm outline-none" />
                  <input name="price" required placeholder="Price (e.g. From 80 QR)" className="w-full bg-white border border-blue-100 p-2 rounded-md text-sm outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input name="time" required placeholder="Est. Time (e.g. 3-5 days)" className="w-full bg-white border border-blue-100 p-2 rounded-md text-sm outline-none" />
                  <textarea name="description" required placeholder="Description" rows={1} className="w-full bg-white border border-blue-100 p-2 rounded-md text-sm outline-none" />
                </div>
                <button type="submit" className="bg-[#93C5FD] text-white px-6 py-2 rounded-lg font-bold shadow-[2px_2px_0px_#60A5FA] w-full text-sm">
                  Add Service
                </button>
              </form>

              <div className="space-y-4">
                {commissionServices.map(service => (
                  <div key={service._id} className="bg-white border-2 border-[#F4E9E7] p-4 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="font-bold text-stone-600">{service.emoji} {service.name} <span className="text-xs bg-blue-100 text-blue-600 px-2 rounded-full ml-2">{service.price}</span></p>
                      <p className="text-xs text-stone-500 mt-1">{service.description}</p>
                    </div>
                    <button onClick={() => handleDeleteService(service._id)} className="p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "requests" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-[#FCA5A5] text-lg drop-shadow-[1px_1px_0px_#DAADB0]">Commission Requests</h3>
              </div>
              <div className="space-y-4">
                {commissionRequests.length === 0 ? <p className="text-stone-400 font-bold">No requests yet.</p> : null}
                {commissionRequests.map(req => (
                  <div key={req._id} className="bg-white border-2 border-[#F4E9E7] p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-stone-600">{req.name} <span className="text-xs font-normal text-stone-400 ml-2">{req.email}</span></p>
                        <p className="text-sm font-black text-[#DAADB0]">{req.tier}</p>
                      </div>
                      <select 
                        value={req.status} 
                        onChange={(e) => handleRequestStatus(req._id, e.target.value)}
                        className={`text-xs font-bold px-3 py-1 rounded-full outline-none ${req.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : req.status === 'Reviewing' ? 'bg-blue-100 text-blue-700' : req.status === 'Accepted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Reviewing">Reviewing</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Declined">Declined</option>
                      </select>
                    </div>
                    {req.refs && <p className="text-xs text-blue-400 bg-blue-50 p-2 rounded"><a href={req.refs} target="_blank" rel="noreferrer">References Link</a></p>}
                    <div className="bg-stone-50 p-3 rounded-lg text-sm text-stone-600 whitespace-pre-wrap">{req.details}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "messages" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-[#FDE047] text-lg drop-shadow-[1px_1px_0px_#DAADB0]">Contact Messages</h3>
              </div>
              <div className="space-y-4">
                {contactMessages.length === 0 ? <p className="text-stone-400 font-bold">No messages yet.</p> : null}
                {contactMessages.map(msg => (
                  <div key={msg._id} className="bg-white border-2 border-[#F4E9E7] p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-stone-600">{msg.name} <span className="text-xs font-normal text-stone-400 ml-2">{msg.email}</span></p>
                        <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">{msg.type} QUERY</p>
                      </div>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${msg.status === 'Unread' ? 'bg-red-100 text-red-600' : msg.status === 'Replied' ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-600'}`}>
                        {msg.status}
                      </span>
                    </div>
                    <div className="bg-stone-50 p-3 rounded-lg text-sm text-stone-600 whitespace-pre-wrap">"{msg.message}"</div>
                    {msg.status === 'Replied' ? (
                      <div className="bg-green-50 p-3 rounded-lg text-xs text-green-700 border border-green-200">
                        <b>Your Reply:</b> {msg.adminReply}
                      </div>
                    ) : (
                      <button onClick={() => handleMessageReply(msg._id)} className="text-xs font-bold text-[#DAADB0] hover:text-[#C8959A] flex items-center gap-1">
                        Reply via Email
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-stone-500 text-lg">App Settings</h3>
              </div>
              <div className="bg-white border-2 border-[#F4E9E7] p-6 rounded-xl space-y-4">
                <div>
                  <h4 className="font-bold text-[#DAADB0] mb-2">Artist Home/Studio Location</h4>
                  <p className="text-xs text-stone-500 mb-4">Set your pickup location. This is used to calculate delivery fees for Snoosend.</p>
                  <MapPicker position={artistLocation || {lat: 25.2854, lng: 51.5310}} onPositionChange={(pos) => setArtistLocation(prev => ({...prev, lat: pos.lat, lng: pos.lng}))} />
                  
                  <div className="mt-4">
                    <h5 className="font-bold text-stone-600 text-sm mb-1">Written Address</h5>
                    <textarea 
                      placeholder="e.g. West Bay, Building 42, near the pink bakery..."
                      value={artistLocation?.textAddress || ""}
                      onChange={(e) => setArtistLocation(prev => prev ? { ...prev, textAddress: e.target.value } : { lat: 25.2854, lng: 51.5310, textAddress: e.target.value })}
                      className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0] min-h-[60px]"
                    />
                  </div>
                  
                  <button onClick={handleSaveLocation} className="mt-4 bg-[#DAADB0] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#C8959A] transition-all text-sm shadow-[2px_2px_0px_#A8A29E]">Save Location</button>
                </div>
              </div>
            </div>
          )}

             {activeTab === "admins" && (
            <div>
              <h3 className="font-black text-stone-700 text-lg mb-6">Manage Admins</h3>
              <form onSubmit={handleCreateAdmin} className="bg-stone-50 border-2 border-dashed border-stone-200 p-4 rounded-xl mb-6 space-y-3">
                <h4 className="text-sm font-bold text-stone-600">Create New Admin</h4>
                <div className="grid grid-cols-2 gap-3">
                  <input required type="email" placeholder="Admin Email" value={newAdminEmail} onChange={e => setNewAdminEmail(e.target.value)}
                    className="w-full bg-white border border-stone-200 p-2 rounded-md text-sm outline-none focus:border-stone-400" />
                  <input required type="password" placeholder="Password" value={newAdminPassword} onChange={e => setNewAdminPassword(e.target.value)}
                    className="w-full bg-white border border-stone-200 p-2 rounded-md text-sm outline-none focus:border-stone-400" />
                </div>
                <button type="submit" className="bg-stone-700 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-[2px_2px_0px_#A8A29E]">Create Admin</button>
              </form>
              <div className="space-y-3">
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Existing DB Admins</p>
                {adminList.length === 0 && <p className="text-stone-400 text-sm">No additional admins created yet. The super admin is configured via .env</p>}
                {adminList.map(a => (
                  <div key={a._id} className="bg-white border border-stone-100 p-3 rounded-lg flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-stone-600">{a.email}</p>
                      <p className="text-xs text-stone-400">Created: {new Date(a.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className="text-xs bg-stone-100 text-stone-500 px-2 py-1 rounded-full font-bold">Admin</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "portfolio" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-[#DAADB0] text-lg">Portfolio Projects 🎨</h3>
                <button 
                  onClick={() => {
                    setEditingPortfolio(null);
                    setVideoLinks([]);
                    setSubVideoLinks([]);
                    setShowAddPortfolio(true);
                  }}
                  className="bg-[#C0DBB8] text-white px-4 py-2 rounded-lg font-bold shadow-[2px_2px_0px_#A0C895] text-sm flex items-center gap-2"
                >
                  <FolderPlus size={16} /> Add Project
                </button>
              </div>

              {showAddPortfolio && (
                <form onSubmit={handleAddPortfolioProject} className="bg-white border-2 border-dashed border-[#DAADB0] p-6 rounded-xl mb-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-stone-600">{editingPortfolio ? "Edit Project" : "New Portfolio Project"}</h4>
                    <button type="button" onClick={() => { setShowAddPortfolio(false); setEditingPortfolio(null); }} className="text-stone-400 hover:text-stone-600 text-sm">âœ• Close</button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input name="projectName" required defaultValue={editingPortfolio?.projectName} placeholder="Project Name" className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]" />
                    <input name="categoryName" required defaultValue={editingPortfolio?.categoryName} placeholder="Category (e.g. 3D Art, Installations)" className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input name="slug" required defaultValue={editingPortfolio?.slug} placeholder="Slug (e.g. my-cool-project)" className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]" />
                    <div>
                      <label className="block text-xs font-bold text-stone-400 mb-1">Project Cover Image {editingPortfolio && <span className="font-normal">(leave blank to keep current)</span>}</label>
                      <input type="file" name="projectImage" accept="image/*" className="w-full text-sm" />
                    </div>
                  </div>
                  <input name="smallDescription" defaultValue={editingPortfolio?.smallDescription} placeholder="Short Description (shown on cards)" className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]" />
                  <textarea name="longDescription" defaultValue={editingPortfolio?.longDescription} placeholder="Full Long Description" rows={4} className="w-full bg-[#F4E9E7]/30 border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]" />
                  
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-stone-500">Primary Video Links</label>
                    {videoLinks.map((vl, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input value={vl.link} onChange={e => { const a = [...videoLinks]; a[idx].link = e.target.value; setVideoLinks(a); }} placeholder="YouTube/embed link" className="flex-1 bg-white border border-[#F4E9E7] p-2 rounded-md text-sm" />
                        <input value={vl.videoDescription} onChange={e => { const a = [...videoLinks]; a[idx].videoDescription = e.target.value; setVideoLinks(a); }} placeholder="Description (optional)" className="flex-1 bg-white border border-[#F4E9E7] p-2 rounded-md text-sm" />
                        <button type="button" onClick={() => setVideoLinks(videoLinks.filter((_, i) => i !== idx))} className="text-red-400 text-xs px-2 py-1 rounded hover:bg-red-50">âœ•</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => setVideoLinks([...videoLinks, {link:"", videoDescription:""}])} className="text-xs font-bold text-[#DAADB0] hover:underline">+ Add Video Link</button>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-stone-500">Sub / Additional Video Links</label>
                    {subVideoLinks.map((vl, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input value={vl.link} onChange={e => { const a = [...subVideoLinks]; a[idx].link = e.target.value; setSubVideoLinks(a); }} placeholder="YouTube/embed link" className="flex-1 bg-white border border-[#F4E9E7] p-2 rounded-md text-sm" />
                        <input value={vl.videoDescription} onChange={e => { const a = [...subVideoLinks]; a[idx].videoDescription = e.target.value; setSubVideoLinks(a); }} placeholder="Description (optional)" className="flex-1 bg-white border border-[#F4E9E7] p-2 rounded-md text-sm" />
                        <button type="button" onClick={() => setSubVideoLinks(subVideoLinks.filter((_, i) => i !== idx))} className="text-red-400 text-xs px-2 py-1 rounded hover:bg-red-50">âœ•</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => setSubVideoLinks([...subVideoLinks, {link:"", videoDescription:""}])} className="text-xs font-bold text-[#DAADB0] hover:underline">+ Add Sub Video Link</button>
                  </div>

                  <button type="submit" className="w-full bg-[#DAADB0] text-white py-2.5 rounded-lg font-bold shadow-[2px_2px_0px_#C8959A] mt-2">
                    {editingPortfolio ? "Save Changes" : "Add Project"}
                  </button>
                </form>
              )}

              {portfolioProjects.length === 0 && !showAddPortfolio && (
                <p className="text-stone-400 font-bold text-sm py-8 text-center border-2 border-dashed border-[#F4E9E7] rounded-xl">No portfolio projects found. Click "Add Project" to get started!</p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {portfolioProjects.map(proj => (
                  <div key={proj._id} className="bg-white border-2 border-[#F4E9E7] rounded-xl overflow-hidden flex flex-col hover:border-[#DAADB0] hover:shadow-[3px_3px_0px_#F4E9E7] transition-all">
                    <div className="h-32 bg-stone-100 overflow-hidden relative">
                      <img src={proj.projectImage} alt={proj.projectName} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-md font-bold uppercase tracking-wider">{proj.categoryName}</div>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h4 className="font-bold text-[#DAADB0] text-sm">{proj.projectName}</h4>
                      {proj.smallDescription && <p className="text-xs text-stone-500 mt-1 line-clamp-2">{proj.smallDescription}</p>}
                      <div className="mt-auto pt-4 flex gap-2">
                        <button 
                          onClick={() => {
                            setEditingPortfolio(proj);
                            setVideoLinks(proj.videoLink?.filter((v: any) => v.link) || []);
                            setSubVideoLinks(proj.subVideoLink?.filter((v: any) => v.link) || []);
                            setShowAddPortfolio(true);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="flex-1 bg-stone-100 text-stone-600 py-1.5 rounded-md text-xs font-bold hover:bg-stone-200 transition-colors flex items-center justify-center gap-1"
                        >
                          <Edit2 size={12} /> Edit
                        </button>
                        <button 
                          onClick={() => handleDeletePortfolio(proj._id)}
                          className="flex-1 bg-red-50 text-red-400 py-1.5 rounded-md text-xs font-bold hover:bg-red-100 hover:text-red-500 transition-colors flex items-center justify-center gap-1"
                        >
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    </div>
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

