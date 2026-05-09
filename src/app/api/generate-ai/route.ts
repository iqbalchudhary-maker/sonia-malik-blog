import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { prompt } = await req.json();

  // Sonia Malik as SEO Expert focus logic
  const aiTitle = `SEO Strategy: How to Rank for ${prompt}`;
  const aiExcerpt = `Discover the latest SEO techniques by Sonia Malik to dominate search results for ${prompt}.`;
  const aiContent = `
    <h2>Mastering SEO for ${prompt}</h2>
    <p>As an SEO expert, I've seen many trends come and go, but the core of organic growth remains consistent: <strong>Value and Relevance</strong>.</p>
    <p>To rank effectively for ${prompt}, you need a mix of technical optimization, high-quality backlinking, and semantic content coverage.</p>
    <ul>
      <li>Keyword Research for ${prompt}</li>
      <li>On-Page Optimization</li>
      <li>User Experience (UX) signals</li>
    </ul>
    <p>Stay tuned to my blog for more digital marketing insights!</p>
  `;

  return NextResponse.json({
    title: aiTitle,
    excerpt: aiExcerpt,
    content: aiContent,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop" // Default SEO Image
  });
}