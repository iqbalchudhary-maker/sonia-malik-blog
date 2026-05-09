"use client";
import { useState } from 'react';

export default function BlogForm({ initialData, onSuccess }: any) {
  // Initial state for resetting the form
  const emptyState = {
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    image: '',
    author: 'Sonia Malik',
    tags: '',
    published: true
  };

  const [formData, setFormData] = useState(initialData || emptyState);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        // 1. Success message show karein
        alert("✅ Blog Saved Successfully!");
        
        // 2. Pehle wala data gaib (Reset form)
        setFormData(emptyState);
        
        // 3. AdminDashboard refresh karein
        if (onSuccess) onSuccess(); 
      } else {
        const errorData = await res.json();
        alert(`❌ Error: ${errorData.details || "Failed to save"}`);
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong!");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-3xl border shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs font-black uppercase text-slate-500 mb-2">Blog Title</label>
          <input 
            type="text"
            value={formData.title}
            onChange={(e) => {
              const title = e.target.value;
              const slug = title.toLowerCase().trim().replace(/[^\w ]+/g, '').replace(/ +/g, '-');
              setFormData({...formData, title, slug});
            }}
            className="w-full p-3 border rounded-xl outline-indigo-600 font-bold"
            placeholder="e.g. AI Trends 2026"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-black uppercase text-slate-500 mb-2">URL Slug</label>
          <input 
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({...formData, slug: e.target.value})}
            className="w-full p-3 border rounded-xl outline-indigo-600 bg-slate-50"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-black uppercase text-slate-500 mb-2">Image URL</label>
        <input 
          type="text"
          value={formData.image}
          onChange={(e) => setFormData({...formData, image: e.target.value})}
          className="w-full p-3 border rounded-xl outline-indigo-600"
          placeholder="https://images.unsplash.com/..."
        />
      </div>

      <div>
        <label className="block text-xs font-black uppercase text-slate-500 mb-2">Short Excerpt</label>
        <textarea 
          value={formData.excerpt}
          onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
          className="w-full p-3 border rounded-xl outline-indigo-600 h-20 text-sm"
          placeholder="Brief summary..."
          required
        />
      </div>

      <div>
        <label className="block text-xs font-black uppercase text-slate-500 mb-2">Full Content</label>
        <textarea 
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          className="w-full p-4 border rounded-2xl outline-indigo-600 h-64 font-mono text-sm bg-slate-50"
          placeholder="Write here..."
          required
        />
      </div>

      <button 
        type="submit" 
        disabled={isSaving}
        className={`w-full py-4 rounded-2xl font-black text-white transition-all ${isSaving ? 'bg-slate-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
      >
        {isSaving ? "Saving..." : "Publish Blog Post"}
      </button>
    </form>
  );
}