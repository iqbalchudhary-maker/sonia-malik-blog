import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(blogs);
  } catch (error) {
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Slug generation with uniqueness check
    // Hum Title ke saath timestamp laga rahe hain taake 'Unique constraint failed' na aaye
    const baseSlug = (body.slug || body.title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    
    const uniqueSlug = `${baseSlug}-${Date.now()}`; 

    const blog = await prisma.blog.create({
      data: {
        title: body.title,
        slug: uniqueSlug,
        content: body.content,
        excerpt: body.excerpt || "",
        image: body.image || "",
        author: body.author || "Sonia Malik",
        metaTitle: body.title,
        metaDescription: body.excerpt || "",
        published: true,
        aiGenerated: false
      }
    });

    return NextResponse.json(blog);

  } catch (error: any) {
    console.error("PRISMA ERROR:", error.message);
    // NextResponse yahan lazmi hona chahiye taake crash na ho
    return NextResponse.json({ 
      error: "Failed to create blog", 
      details: error.message 
    }, { status: 500 });
  }
}