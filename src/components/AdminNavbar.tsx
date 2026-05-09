import Link from 'next/link';

export default function AdminNavbar() {
  return (
    <div className="flex items-center justify-between mb-8 pb-4 border-b">
      <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Admin Dashboard</h2>
      <div className="flex gap-4">
        <Link href="/" className="text-xs font-semibold bg-slate-200 px-3 py-1 rounded">Main Site</Link>
      </div>
    </div>
  );
}