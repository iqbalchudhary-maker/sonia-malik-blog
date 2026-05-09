import Link from 'next/link';

export default function BlogCard({ blog }: { blog: any }) {
  return (
    <Link href={`/blog/${blog.slug}`} className="group">
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
        <div className="relative h-56 overflow-hidden">
          <img 
            src={blog.image || '/placeholder.jpg'} 
            alt={blog.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-6">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">SEO Tips</span>
          <h2 className="text-xl font-bold mt-2 mb-3 leading-tight text-slate-900 group-hover:text-blue-600 transition">
            {blog.title}
          </h2>
          <p className="text-slate-500 text-sm line-clamp-2">
            {blog.excerpt}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">SM</div>
            <span className="text-xs text-slate-400 font-medium">By Sonia Malik</span>
          </div>
        </div>
      </div>
    </Link>
  );
}