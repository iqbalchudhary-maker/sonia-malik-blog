"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [pass, setPass] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === "sonia123") { // Aap password change kar sakte hain
      localStorage.setItem("isAdmin", "true");
      router.push("/admin");
    } else {
      alert("Invalid Password");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-3xl shadow-xl w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Sonia Malik Login</h1>
        <input 
          type="password" 
          placeholder="Enter Admin Password" 
          className="w-full p-3 border rounded-xl mb-4 outline-none focus:ring-2 ring-indigo-500"
          onChange={(e) => setPass(e.target.value)}
        />
        <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700">
          Access Dashboard
        </button>
      </form>
    </div>
  );
}