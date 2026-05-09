import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  req: Request, 
  { params }: { params: Promise<{ id: string }> } // Type ko Promise banaya
) {
  try {
    // Params ko unwrap (await) karna lazmi hai
    const { id } = await params; 

    await prisma.blog.delete({
      where: { id: id }
    });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error: any) {
    console.error("Delete Error:", error.message);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}

// Agar aapko Edit ke liye PUT request bhi chahiye toh wo bhi niche hai:
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updatedBlog = await prisma.blog.update({
      where: { id: id },
      data: {
        title: body.title,
        content: body.content,
        excerpt: body.excerpt,
        image: body.image,
        // Slug ko edit par update karna optional hai
      }
    });

    return NextResponse.json(updatedBlog);
  } catch (error: any) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}