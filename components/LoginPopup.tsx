"use client";

import { useState, useContext } from "react";
import { loginUser, registerUser } from "@/lib/api";
import { AppContext } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";

export default function LoginPopup() {
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const ctx = useContext(AppContext)!;
  const { showToast } = useToast();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res =
        mode === "login"
          ? await loginUser(form)
          : await registerUser(form);

      if (res.data.token && res.data.success) {
        ctx.setToken(res.data.token);
        localStorage.setItem("token", res.data.token);
        ctx.setShowLogin(false);
        showToast(mode === "login" ? "Welcome Back! 🌿" : "Account Created! 🪴", "success");
      } else {
        showToast(res.data.message || "Invalid credentials or server error.", "error");
      }
    } catch (err: any) {
      showToast(err.response?.data?.message || err.message || "An error occurred.", "error");
    }
  };

  return (
    <div className="font-sans fixed inset-0 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center z-[100]">
      <form
        onSubmit={submit}
        className="w-[max(23vw,330px)] text-stone-600 bg-white flex flex-col gap-6 py-6 px-7 border-2 border-[#DAADB0] rounded-lg shadow-[4px_4px_0px_#DAADB0]"
      >
        <div className="flex justify-between items-center text-[#DAADB0]">
          <h2 className="font-black text-xl tracking-tight">{mode === "login" ? "Welcome Back 🌿" : "Join Us 🪴"}</h2>
          <button type="button" className="text-2xl font-bold cursor-pointer hover:text-[#C0DBB8] transition-colors" onClick={() => ctx.setShowLogin(false)}>&#215;</button>
        </div>
       
        <div className="flex flex-col gap-3">
          {mode === "signup" && (
            <input
              className="outline-none border-2 border-[#F4E9E7] focus:border-[#DAADB0] p-2.5 rounded-md text-sm bg-[#F4E9E7]/30 transition-colors"
              placeholder="Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          )}

          <input
            className="outline-none border-2 border-[#F4E9E7] focus:border-[#DAADB0] p-2.5 rounded-md text-sm bg-[#F4E9E7]/30 transition-colors"
            placeholder="Email"
            type="email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="outline-none border-2 border-[#F4E9E7] focus:border-[#DAADB0] p-2.5 rounded-md text-sm bg-[#F4E9E7]/30 transition-colors"
            placeholder="Password"
            type="password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <button className="bg-[#C0DBB8] p-3 rounded-md text-white font-bold text-sm cursor-pointer hover:bg-[#A8C89E] transition-colors shadow-[2px_2px_0px_#DAADB0] active:translate-y-[1px] active:shadow-none mt-2">
          {mode === "login" ? "Login" : "Create Account"}
        </button>
        
        <div className="text-center mt-2">
          {mode === "login" ? (
            <p className="text-xs text-stone-500">
              New around here?{" "}
              <span
                className="font-bold cursor-pointer text-[#DAADB0] hover:text-[#C0DBB8] transition-colors"
                onClick={() => setMode("signup")}
              >
                Create an account
              </span>
            </p>
          ) : (
            <p className="text-xs text-stone-500">
              Already have an account?{" "}
              <span
                className="font-bold cursor-pointer text-[#DAADB0] hover:text-[#C0DBB8] transition-colors"
                onClick={() => setMode("login")}
              >
                Login here
              </span>
            </p>
          )}
        </div>
        
      </form>
    </div>
  );
}
