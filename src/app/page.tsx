import { prisma } from "@/lib/prisma";
import BlogCard from "@/components/BlogCard";

// SEO optimization: Har ghante content refresh hoga
export const revalidate = 3600; 

// Blog ki type define karna zaroori hai taake TypeScript error na de
interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export default async function HomePage() {
  // Database se blogs fetch karna
  const blogs = await prisma.blog.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Expert SEO Insights</span>
          {/* Tailwind Fix: bg-linear-to-r use kiya gaya hai */}
          <h1 className="text-5xl md:text-7xl font-extrabold mt-4 mb-6 tracking-tight bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-600">
            Sonia Malik SEO.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Proven strategies to dominate Google search results and grow your organic traffic.
          </p>
        </div>

        {/* Blog Grid */}
        {blogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* TypeScript Fix: 'blog' ko 'Blog' type assign ki gai hai */}
            {blogs.map((blog: Blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-3xl border-slate-200">
            <p className="text-slate-400">No blog posts found yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}