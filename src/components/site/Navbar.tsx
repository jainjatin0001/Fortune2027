'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SignInButton, UserButton, useClerk, useUser } from '@clerk/nextjs';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  COURSES_MENU,
  NAV_MENU_LABELS,
  NAV_PAGE_LINKS,
  NAV_PROMO,
  ROUTES,
  TEST_PREP_MENU,
  type NavColumn,
  type NavGroup,
  type SiteLink,
} from '@/constants';
import type { FreeCourseNavSection } from '@/content/sat-free-courses';
import { FreeCoursesMenu } from './FreeCoursesMenu';
import { AuthLink } from './AuthLink';
import { Logo } from './Logo';
import { CLERK_SITE_APPEARANCE } from './clerkAppearance';

type MenuKey = keyof typeof NAV_MENU_LABELS;

const isMouse = (e: React.PointerEvent) => e.pointerType === 'mouse';

/**
 * Public site header: logo, "Test prep" and "Courses" mega menus, page links (Practice opens the practice page),
 * Sign in + Dashboard. Menus follow the disclosure pattern: a real button with
 * aria-expanded, hover opens for mouse only, Esc closes and returns focus,
 * focus leaving the header closes. Below lg the nav moves into a full-screen sheet.
 */
export function Navbar({ freeCourses }: { freeCourses: FreeCourseNavSection[] }) {
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const triggers = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>({});
  const burger = useRef<HTMLButtonElement>(null);
  const prepId = useId();
  const coursesId = useId();

  // No page scroll behind the mobile sheet
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const trigger = (key: MenuKey, panelId: string) => (
    <button
      ref={(el) => {
        triggers.current[key] = el;
      }}
      type="button"
      aria-expanded={menu === key}
      aria-controls={panelId}
      onPointerEnter={(e) => isMouse(e) && setMenu(key)}
      onClick={() => setMenu(menu === key ? null : key)}
      className={cn('flex cursor-pointer items-center gap-1 hover:text-accent-700', menu === key && 'text-accent-700')}
    >
      {NAV_MENU_LABELS[key]}
      <ChevronDown aria-hidden className={cn('h-3.5 w-3.5 transition-transform', menu === key && 'rotate-180')} />
    </button>
  );

  const pageLink = ({ label, href }: SiteLink) => (
    <Link
      key={href}
      href={href}
      aria-current={isActive(href) ? 'page' : undefined}
      onPointerEnter={(e) => isMouse(e) && setMenu(null)}
      className={cn('hover:text-accent-700', isActive(href) && 'text-accent-700')}
    >
      {label}
    </Link>
  );

  return (
    <header
      className="sticky top-0 z-[200] border-b border-divider bg-bg"
      onPointerLeave={(e) => isMouse(e) && setMenu(null)}
      // Any link click navigates, and Sign in opens its pop-up: close whatever is open
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a, [data-closes-menu]')) {
          setMenu(null);
          setMobileOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        if (menu) {
          triggers.current[menu]?.focus();
          setMenu(null);
        } else if (mobileOpen) {
          setMobileOpen(false);
          burger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu(null);
      }}
    >
      <div className="container-site flex items-center gap-6 whitespace-nowrap py-3.5">
        <Logo className="mr-auto" />

        {/* Clear space before the account buttons so the links don't crowd "Dashboard"; scales with the screen width */}
        <nav aria-label="Main" className="hidden items-center gap-[18px] font-heading text-[17px] lg:mr-[clamp(8px,1.6vw,24px)] lg:flex">
          {pageLink(NAV_PAGE_LINKS.practice)}
          {trigger('prep', prepId)}
          {trigger('courses', coursesId)}
          {pageLink(NAV_PAGE_LINKS.coding)}
          {pageLink(NAV_PAGE_LINKS.pricing)}
          {pageLink(NAV_PAGE_LINKS.guides)}

          <MegaPanel id={prepId} open={menu === 'prep'}>
            {TEST_PREP_MENU.map((col) => (
              <MenuColumn key={col.title} column={col} />
            ))}
            <div className="flex flex-col gap-2 border-l border-divider pl-7">
              <span className="whitespace-normal font-heading text-[22px]">{NAV_PROMO.title}</span>
              <p className="m-0 whitespace-normal font-body text-sm text-neutral-700">{NAV_PROMO.text}</p>
              <Button asChild variant="sitePrimary" size="siteSm" className="self-start">
                <AuthLink href={NAV_PROMO.cta.href} signedOutHref={NAV_PROMO.cta.signedOutHref}>
                  {NAV_PROMO.cta.label}
                </AuthLink>
              </Button>
            </div>
          </MegaPanel>

          {/* Narrow "Our courses" column; the free library takes the rest so course titles stay on one line. */}
          <MegaPanel id={coursesId} open={menu === 'courses'} cols="grid-cols-[11rem_minmax(0,1fr)]">
            {COURSES_MENU.map((col) => (
              <MenuColumn key={col.title} column={col} />
            ))}
            <FreeCoursesMenu sections={freeCourses} />
          </MegaPanel>
        </nav>

        <div className="flex items-center gap-2">
          <AuthActions className="hidden sm:flex" />
          <button
            ref={burger}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="site-mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="rounded-[4px] p-2 hover:bg-text/7 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && <MobileSheet isActive={isActive} freeCourses={freeCourses} />}
    </header>
  );
}

/** Full-width dropdown panel. `cols` sets the grid (default: four equal columns). */
function MegaPanel({ id, open, cols = 'grid-cols-4', children }: { id: string; open: boolean; cols?: string; children: React.ReactNode }) {
  return (
    <div id={id} hidden={!open} className="absolute inset-x-0 top-full border-b border-divider bg-bg shadow-md">
      <div className={cn('container-site grid gap-8 pb-8 pt-7', cols)}>{children}</div>
    </div>
  );
}

/** One mega-menu column: title (a link when it has an href), optional note, links, then an optional group below. Desktop and mobile. */
function MenuColumn({ column, mobile }: { column: NavColumn; mobile?: boolean }) {
  return (
    <div className="flex flex-col gap-7">
      <MenuGroup group={column} mobile={mobile} />
      {column.below && <MenuGroup group={column.below} mobile={mobile} />}
    </div>
  );
}

function MenuGroup({ group, mobile }: { group: NavGroup; mobile?: boolean }) {
  const titleClass = cn('font-heading text-text', mobile ? 'text-2xl' : 'text-[22px]');
  return (
    <div className="flex flex-col gap-2">
      <div>
        {group.href ? (
          <Link href={group.href} className={cn(titleClass, 'hover:text-accent-700')}>
            {group.title}
          </Link>
        ) : (
          <span className={titleClass}>{group.title}</span>
        )}
        {group.note && <p className="kicker m-0 mt-0.5 text-[12px]">{group.note}</p>}
      </div>
      {group.links.map((l) => (
        <AuthLink key={l.label} href={l.href} signedOutHref={l.signedOutHref} className={cn('link', !mobile && 'font-body text-base')}>
          {l.label}
        </AuthLink>
      ))}
    </div>
  );
}

/** Sign in (modal) + Dashboard when signed out; Dashboard + account menu when signed in. */
function AuthActions({ className, block }: { className?: string; block?: boolean }) {
  const { isLoaded, isSignedIn, user } = useUser();
  const clerk = useClerk();
  const signedIn = isLoaded && isSignedIn;
  return (
    <div className={cn('items-center', block ? 'flex flex-col items-stretch gap-2' : 'flex gap-3', className)}>
      {!signedIn && (
        <SignInButton mode="modal" appearance={CLERK_SITE_APPEARANCE}>
          <Button variant="siteGhost" size="siteSm" className="text-text" data-closes-menu>
            Sign in
          </Button>
        </SignInButton>
      )}
      <Button asChild variant="sitePrimary" size="siteSm">
        <Link href={ROUTES.dashboard}>Dashboard</Link>
      </Button>
      {signedIn && !block && (
        // Extra space so the avatar doesn't sit against the Dashboard button; grows with the screen (≈4px on phones, 12px on desktop)
        <span className="ml-[clamp(4px,0.8vw,12px)] flex">
          <UserButton appearance={{ elements: { avatarBox: 'w-8 h-8' } }} />
        </span>
      )}
      {/* Phones: the header has no avatar, so the menu carries the account and sign-out */}
      {signedIn && block && (
        <div className="mt-4 border-t border-divider pt-4 sm:hidden">
          <div className="mb-3 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- Clerk avatar URL */}
            <img src={user.imageUrl} alt="" className="h-9 w-9 rounded-full" />
            <div className="min-w-0 text-sm">
              <div className="truncate">{user.fullName || user.username || 'Your account'}</div>
              <div className="truncate text-neutral-700">{user.primaryEmailAddress?.emailAddress}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="siteSecondary" size="siteSm" data-closes-menu onClick={() => clerk.openUserProfile({ appearance: CLERK_SITE_APPEARANCE })}>
              Account
            </Button>
            <Button variant="siteGhost" size="siteSm" className="text-text" data-closes-menu onClick={() => clerk.signOut({ redirectUrl: ROUTES.home })}>
              Sign out
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Full-screen menu below the header (phones and tablets), same groups as desktop. */
function MobileSheet({ isActive, freeCourses }: { isActive: (href: string) => boolean; freeCourses: FreeCourseNavSection[] }) {
  const groupTitle = 'kicker mb-3 text-[13px]';
  const bigLink = (l: SiteLink) => (
    <Link
      key={l.href}
      href={l.href}
      aria-current={isActive(l.href) ? 'page' : undefined}
      className="block border-t border-divider py-3 font-heading text-2xl"
    >
      {l.label}
    </Link>
  );
  return (
    <nav
      id="site-mobile-nav"
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 top-[var(--nav-height)] overflow-y-auto border-t border-divider bg-bg lg:hidden"
    >
      <div className="container-site flex flex-col gap-8 py-6">
        <div className="border-b border-divider">{bigLink(NAV_PAGE_LINKS.practice)}</div>
        <div>
          <p className={groupTitle}>{NAV_MENU_LABELS.prep}</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {TEST_PREP_MENU.map((col) => (
              <MenuColumn key={col.title} column={col} mobile />
            ))}
          </div>
        </div>
        <div>
          <p className={groupTitle}>{NAV_MENU_LABELS.courses}</p>
          <div className="flex flex-col gap-8">
            {COURSES_MENU.map((col) => (
              <MenuColumn key={col.title} column={col} mobile />
            ))}
            <FreeCoursesMenu sections={freeCourses} mobile />
          </div>
        </div>
        <div className="border-b border-divider">
          {[NAV_PAGE_LINKS.coding, NAV_PAGE_LINKS.pricing, NAV_PAGE_LINKS.guides].map(bigLink)}
        </div>
        <AuthActions block />
      </div>
    </nav>
  );
}
