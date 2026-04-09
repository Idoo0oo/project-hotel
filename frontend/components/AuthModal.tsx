"use client";

import { useState } from "react";

type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: any) => void;
};

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  
  // Forms
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const payload = mode === "login" 
      ? { email, password }
      : { name, email, phone, password };

    try {
      const res = await fetch(`http://localhost:8080${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        setErrorMsg(data.error || "An error occurred.");
        setLoading(false);
        return;
      }

      if (mode === "login") {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        onSuccess(data.user);
        onClose();
      } else {
        // Setup after register
        setMode("login");
        setSuccessMsg("Registration successful. You may now sign in.");
      }
    } catch (err) {
      setErrorMsg("Network or API offline.");
    }
    
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/90 backdrop-blur-sm transition-opacity">
      <div className="relative w-full max-w-md bg-[#080808] border border-zinc-800 shadow-2xl p-8 md:p-12 mx-4 z-50">
        
        {/* Close Toggle */}
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 text-zinc-600 hover:text-pearl text-xs font-sans uppercase tracking-[0.2em] transition-colors"
        >
          Close [x]
        </button>

        {/* Header branding */}
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl uppercase text-pearl tracking-widest mb-2">
            {mode === "login" ? "Identity" : "Register"}
          </h2>
          <p className="text-xs text-zinc-500 tracking-widest uppercase mb-4">
            {mode === "login" ? "Enter the sanctuary" : "Secure your position"}
          </p>
          <div className="w-12 h-px bg-champagne mx-auto"></div>
        </div>

        {errorMsg && <div className="text-xs text-red-500 mb-6 uppercase tracking-widest border border-red-900/50 bg-red-950/20 p-3 text-center">{errorMsg}</div>}
        {successMsg && <div className="text-xs text-champagne mb-6 uppercase tracking-widest border border-champagne/50 bg-champagne/10 p-3 text-center">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {mode === "register" && (
            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">Legal Name</label>
              <input 
                type="text" required value={name} onChange={e => setName(e.target.value)}
                className="bg-transparent border-b border-zinc-800 pb-2 pt-1 text-pearl text-sm outline-none focus:border-champagne transition-colors"
              />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">Email Address</label>
            <input 
              type="email" required value={email} onChange={e => setEmail(e.target.value)}
              className="bg-transparent border-b border-zinc-800 pb-2 pt-1 text-pearl text-sm outline-none focus:border-champagne transition-colors"
            />
          </div>

          {mode === "register" && (
            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">Phone</label>
              <input 
                type="text" required value={phone} onChange={e => setPhone(e.target.value)}
                className="bg-transparent border-b border-zinc-800 pb-2 pt-1 text-pearl text-sm outline-none focus:border-champagne transition-colors"
              />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">Master Password</label>
            <input 
              type="password" required value={password} onChange={e => setPassword(e.target.value)}
              className="bg-transparent border-b border-zinc-800 pb-2 pt-1 text-pearl text-sm outline-none focus:border-champagne transition-colors"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-pearl text-obsidian uppercase tracking-widest font-semibold py-4 hover:bg-champagne transition-colors mt-6 text-xs"
          >
            {loading ? "Authenticating..." : (mode === "login" ? "Sign In" : "Request Access")}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            type="button"
            onClick={() => { setMode(mode === "login" ? "register" : "login"); setErrorMsg(""); setSuccessMsg(""); }}
            className="text-[10px] text-zinc-500 hover:text-champagne uppercase tracking-[0.2em] transition-colors"
          >
            {mode === "login" ? "No identity? Establish one" : "Possess identity? Enter here"}
          </button>
        </div>

      </div>
    </div>
  );
}
