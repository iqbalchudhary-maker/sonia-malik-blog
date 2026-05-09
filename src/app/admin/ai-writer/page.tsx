"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AIWriter() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGenerate = async () => {
    if (!prompt) return alert("Kuch likhen taake AI generate kar sake!");
    setLoading(true);

    try {
      const res = await fetch('/api/generate-ai', {
        method: 'POST',
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();

      // Data milne ke baad hum ise localStorage mein save kar sakte hain 
      // taake "Create Blog" page par ye auto-fill ho jaye
      localStorage.setItem("ai_generated_blog", JSON.stringify(data));
      alert("Content Generated! Ab aap ise blog mein convert kar sakte hain.");
      router.push("/admin?mode=create"); // Wapas create mode par bhej dega
    } catch (error) {
      console.error("Error generating AI content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-black text-indigo-900 uppercase mb-2">AI Content Writer</h1>
      <p className="text-slate-500 mb-8">Sonia Malik's SEO brain powered by AI.</p>

      <div className="bg-white p-8 rounded-3xl border shadow-sm">
        <label className="block text-xs font-black uppercase text-slate-400 mb-2">Enter Topic or Keyword</label>
        <input 
          type="text" 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Backlink Strategy 2026"
          className="w-full p-4 border-2 border-slate-100 rounded-2xl mb-4 focus:border-indigo-500 outline-none font-bold"
        />
        
        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all flex items-center justify-center gap-3"
        >
          {loading ? "Sonia AI is Thinking..." : "✨ Generate SEO Content"}
        </button>
      </div>
    </div>
  );
}