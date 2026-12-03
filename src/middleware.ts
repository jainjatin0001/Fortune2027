import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { ROUTES } from '@/constants/routes';

const isPublicRoute = createRouteMatcher([
  '/',
  '/courses(.*)',
  '/subjects(.*)',
  '/sat-prep(.*)',
  '/act-prep(.*)',
  '/ap-prep(.*)',
  ROUTES.highSchool,
  '/coding(.*)',
  '/blog(.*)',
  '/about',
  '/careers',
  '/contact',
  '/pricing',
  ROUTES.privacy,
  ROUTES.terms,
  ROUTES.refunds,
  ROUTES.accessibility,
  '/sign-in(.*)',
  '/sign-up(.*)',
  // Signed-out visitors see a sign-up preview here; other dashboard pages still require sign-in
  '/dashboard',
  '/api/webhook(.*)',
  '/api/contact',
  // Free SAT practice (the save route checks sign-in itself)
  '/api/practice(.*)',
  '/api/newsletter',
  '/api/questions',
  '/sitemap.xml',
  '/robots.txt',
  // IndexNow ownership key (must match INDEXNOW_KEY in src/lib/indexnow.ts)
  '/ffb7e806bba84c119a4ba31421a3eed7.txt',
  // Generated social-preview images and icons must be fetchable by crawlers
  '/opengraph-image(.*)',
  '/twitter-image(.*)',
  '/icon(.*)',
  '/apple-icon(.*)',
]);

const isDashboardRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/profile(.*)',
  '/settings(.*)',
]);

const isAdminRoute = createRouteMatcher([
  '/admin(.*)',
]);

// Everything that needs an account. Any other path is public, so a mistyped or
// old URL shows the 404 page instead of the sign-in page.
const isPrivateArea = createRouteMatcher([
  '/dashboard(.*)',
  '/profile(.*)',
  '/settings(.*)',
  '/admin(.*)',
  '/payment(.*)',
  '/api(.*)',
  '/trpc(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (isPrivateArea(req) && !isPublicRoute(req)) {
    await auth.protect();
  }

  if ((isDashboardRoute(req) && !isPublicRoute(req)) || isAdminRoute(req)) {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.redirect(new URL('/sign-in', req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
