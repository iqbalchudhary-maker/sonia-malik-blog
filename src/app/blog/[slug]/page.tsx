import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>; // Params ko Promise define karein
}

export default async function SingleBlogPage({ params }: Props) {
  // 1. Sabse pehle params ko await karke slug nikalein
  const { slug } = await params;

  // 2. Ab Prisma mein slug use karein
  const blog = await prisma.blog.findUnique({
    where: { slug: slug },
  });

  // 3. Agar blog nahi milta toh 404 show karein
  if (!blog) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-black mb-4">{blog.title}</h1>
      {/* Baaki aapka design yahan aayega */}
      <div dangerouslySetInnerHTML={{ __html: blog.content }} />
    </article>
  );
}