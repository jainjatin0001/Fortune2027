import { NextRequest, NextResponse } from 'next/server';
import { badRequest } from '@/lib/auth';
import { withAdmin, blogApiError } from '../errors';
import { prisma } from '@/lib/prisma';
import { pingIndexNow } from '@/lib/indexnow';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await withAdmin();
    const { id } = await params;
    const body = await req.json();
    const allowed = ['title', 'content', 'excerpt', 'categoryId', 'coverImage', 'tags', 'isPublished', 'isFeatured'];
    const data: Record<string, unknown> = Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));

    if (typeof data.content === 'string' || typeof data.excerpt === 'string') {
      const { sanitizeHtml } = await import('@/components/admin/RichEditor/utils/sanitize');
      if (typeof data.content === 'string') data.content = sanitizeHtml(data.content);
      if (typeof data.excerpt === 'string') data.excerpt = sanitizeHtml(data.excerpt);
    }

    if (typeof data.isPublished === 'boolean' && data.isPublished) {
      data.publishedAt = new Date();
    }

    const post = await prisma.blogPost.update({ where: { id }, data });
    // Also ping on unpublish, so the search engine recrawls and drops the URL.
    if (post.isPublished || 'isPublished' in data) pingIndexNow(`/blog/${post.slug}`, '/blog');
    return NextResponse.json({ post });
  } catch (e) {
    return blogApiError(e, 'update post');
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await withAdmin();
    const { id } = await params;
    if (!id) return badRequest('id is required');

    const post = await prisma.blogPost.delete({ where: { id } });
    if (post.isPublished) pingIndexNow(`/blog/${post.slug}`, '/blog');
    return NextResponse.json({ deleted: true });
  } catch (e) {
    return blogApiError(e, 'delete post');
  }
}
