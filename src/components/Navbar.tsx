import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black text-slate-900 tracking-tighter">
          SONIA<span className="text-blue-600">MALIK.</span>
        </Link>
        <div className="hidden md:flex gap-8 items-center font-medium text-slate-600">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link><Link href="/admin" className="text-slate-300 hover:text-slate-500 text-[10px]">
  Staff Login
</Link>

          <Link 
            href="https://wa.me/923711724533" 
            className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            Hire for SEO
          </Link>
        </div>
      </div>
    </nav>
  );
}