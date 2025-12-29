"use client";

import { useState, useContext } from "react";
import { loginUser, registerUser } from "@/lib/api";
import { AppContext } from "@/context/AppContext";


export default function LoginPopup({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const ctx = useContext(AppContext)!;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res =
      mode === "login"
        ? await loginUser(form)
        : await registerUser(form);

    if (res.data.token && res.data.success) {
      ctx.setToken(res.data.token);
      localStorage.setItem("token", res.data.token);
      ctx.setShowLogin(false);
    }
  };

  return (
    <div className="font-pixelatedSmall fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <form
        onSubmit={submit}
        className="place-self-center w-[max(23vw,330px)] text-[#333] bg-[#FFBECA] flex flex-col gap-6 py-6 px-7 border border-[#200125] rounded-lg text-md"
      >
        <div className="flex justify-between items-center text-black">
          <h2 className="font-bold text-lg text-[#200125]">{mode === "login" ? "Login" : "Sign Up"}</h2>
          <button className="text-xl font-extrabold cursor-pointer" onClick={() => ctx.setShowLogin(false)}>&#215;</button>
            
          
        </div>
       

        {mode === "signup" && (
          <input
            className="outline-none border border-solid border-[#200125] p-2 rounded-md"
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}

        <input
          className="outline-none border border-solid border-[#200125] p-2 rounded-md"
          placeholder="Email"
          type="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="outline-none border border-solid border-[#200125] p-2 rounded-md"
          placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="border-none bg-[#200125] p-2 rounded-md text-white text-lg cursor-pointer">
          {mode === "login" ? "Login" : "Create Account"}
        </button>
        {mode === "login" ? (
          <p className="text-sm">
            Create a new Account?{" "}
            <span
              className="font-semibold cursor-pointer text-[#200125]"
              onClick={() => setMode("signup")}
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-sm">
            Already have an account?{" "}
            <span
              className="text-sm font-semibold cursor-pointer text-[#200125]"
              onClick={() => setMode("login")}
            >
              Login here
            </span>
          </p>
        )}
        
      </form>
    </div>
  );
}
