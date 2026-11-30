import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { requireAdmin, unauthorized, forbidden, badRequest, notFound, serverError } from '@/lib/auth';

/** requireAdmin(), with its auth failures turned into { status } markers for blogApiError. */
export async function withAdmin() {
  try {
    return await requireAdmin();
  } catch (e) {
    if (e instanceof Error && e.message === 'UNAUTHORIZED') throw { status: 401 };
    if (e instanceof Error && e.message === 'FORBIDDEN') throw { status: 403 };
    throw e;
  }
}

/**
 * One error → response mapping for the admin blog routes.
 * Known problems get a message the admin can act on; anything else is logged with
 * its real cause (it used to be swallowed into a bare "Internal server error").
 */
export function blogApiError(e: unknown, action: string): NextResponse {
  if (e && typeof e === 'object' && 'status' in e) {
    const { status } = e as { status: number };
    if (status === 401) return unauthorized();
    if (status === 403) return forbidden();
  }
  // Malformed or truncated request body
  if (e instanceof SyntaxError) return badRequest('Request body is not valid JSON. If the post is very large, try again.');

  if (e instanceof Prisma.PrismaClientKnownRequestError) {
    switch (e.code) {
      case 'P2002': return NextResponse.json({ error: 'That slug is already in use. Choose a different one.' }, { status: 409 });
      case 'P2003': return badRequest('The selected category no longer exists. Pick another category and save again.');
      case 'P2025': return notFound('Post not found. It may have been deleted.');
    }
  }
  if (e instanceof Prisma.PrismaClientValidationError) {
    console.error(`[admin/blog] ${action}: invalid data`, e.message);
    return badRequest('Some fields have invalid values. Check the form and try again.');
  }

  console.error(`[admin/blog] ${action} failed`, e);
  return serverError(
    process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : `Internal server error: ${e instanceof Error ? e.message : String(e)}`,
  );
}
