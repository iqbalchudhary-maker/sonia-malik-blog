"use client";
import { useState, useEffect } from 'react';
import BlogForm from '@/components/BlogForm';

export default function AdminDashboard() {
  const [blogs, setBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // 1. Fetch Blogs from Database
  const fetchBlogs = async () => {
    const res = await fetch('/api/blogs');
    const data = await res.json();
    setBlogs(data);
  };

  useEffect(() => { fetchBlogs(); }, []);

  // 2. Delete Logic
  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
      if (res.ok) fetchBlogs();
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-indigo-900 uppercase">Manage Blogs</h1>
        <button 
          onClick={() => { setEditingBlog(null); setShowForm(!showForm); }}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700"
        >
          {showForm ? "Close Form" : "+ Create New Blog"}
        </button>
      </div>

      {/* Blog Form - Create or Edit */}
      {showForm && (
        <div className="mb-12">
          <BlogForm 
            initialData={editingBlog} 
            onSuccess={() => {
              setShowForm(false);
              fetchBlogs();
            }} 
          />
        </div>
      )}

      {/* Blogs Table - Edit and Delete Options */}
      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4 text-xs font-black uppercase text-slate-500">Title</th>
              <th className="p-4 text-xs font-black uppercase text-slate-500">Date</th>
              <th className="p-4 text-xs font-black uppercase text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {blogs.map((blog: any) => (
              <tr key={blog.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 font-bold text-slate-800">{blog.title}</td>
                <td className="p-4 text-sm text-slate-500">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4 text-right space-x-2">
                  <button 
                    onClick={() => { setEditingBlog(blog); setShowForm(true); }}
                    className="text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-xl font-bold text-sm"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(blog.id)}
                    className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-xl font-bold text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {blogs.length === 0 && (
          <div className="p-10 text-center text-slate-400 font-medium">
            No blogs found. Start by creating one!
          </div>
        )}
      </div>
    </div>
  );
}