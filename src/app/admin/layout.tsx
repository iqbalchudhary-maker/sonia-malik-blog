import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-slate-900 text-white p-6">
        <h2 className="text-xl font-bold mb-8">Admin Panel</h2>
        <nav className="space-y-4">
          <Link href="/admin" className="block hover:text-blue-400">Dashboard</Link>
          <Link href="/" className="block hover:text-blue-400">View Website</Link>
          <Link href="/admin/login" className="block text-red-400 mt-10">Logout</Link>
          <Link href="/admin/ai-writer" className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-indigo-600 hover:text-white rounded-xl transition-all font-medium">
  <span className="text-xl">🪄</span>
  AI Generator
</Link>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}