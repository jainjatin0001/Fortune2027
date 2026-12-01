import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { pageMetadata, toPlainText, courseJsonLd } from '@/lib/seo';
import { formatPrice } from '@/lib/utils';
import { JsonLd } from '@/components/seo/JsonLd';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { Breadcrumbs } from '@/components/site/Breadcrumbs';
import { Plate } from '@/components/site/Plate';
import { EnrollButton } from './EnrollButton';
import { ROUTES } from '@/constants';

// ─── Meta parser ─────────────────────────────────────────────────────────────
// `description` comes out of the Tiptap RichEditor as HTML (e.g. "<p>...</p>"),
// not plain text with literal "\n" line breaks, so the meta block has to be
// unwrapped from its <p>/<br> tags before it can be split into "key: value" lines.
const SEP = '---META---';

function htmlToLines(html: string): string[] {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseMeta(description: string): { descText: string; meta: Record<string, string> } {
  const idx = description.indexOf(SEP);
  if (idx === -1) return { descText: description.trim(), meta: {} };

  // Cut descText at the start of the block (<p>/<div>/<li>/<h1-6>) that holds the
  // marker, so we don't leave a dangling unclosed tag in the rendered HTML.
  const blockOpenRegex = /<(p|div|li|h[1-6])[^>]*>/gi;
  let cutAt = 0;
  let match: RegExpExecArray | null;
  while ((match = blockOpenRegex.exec(description)) && match.index < idx) {
    cutAt = match.index;
  }
  const descText = description.slice(0, cutAt).trim();

  const meta: Record<string, string> = {};
  for (const line of htmlToLines(description.slice(idx + SEP.length))) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const val = line.slice(colon + 1).trim();
    if (key && val) meta[key] = val;
  }
  return { descText, meta };
}

// ─── Meta key → "This course includes" label ─────────────────────────────────
// Keys come from the "---META---" block admins type into the course description,
// so they're normalised ("video lesson" → video_lesson) and common variants mapped.
const META_LABELS: Record<string, (v: string) => string> = {
  video_lessons: (v) => `${v} video lessons`,
  pdf_notes: (v) => `${v} pages of PDF notes`,
  quizzes: (v) => `${v} quizzes`,
  mock_tests: (v) => `${v} full-length mock tests`,
  question_sets: (v) => `${v} question sets`,
  doubt_solving: (v) => `Doubt solving within ${v.toLowerCase()}`,
  access: (v) => `${v} access`,
};
const META_ALIASES: Record<string, string> = {
  video_lesson: 'video_lessons',
  pdf_pages: 'pdf_notes',
  pdf_note: 'pdf_notes',
  qizzes: 'quizzes',
  quiz: 'quizzes',
  mock_test: 'mock_tests',
  question_set: 'question_sets',
  month_access: 'access',
};

function includeLabel(rawKey: string, value: string): string {
  const k = rawKey.trim().toLowerCase().replace(/[\s-]+/g, '_');
  const label = META_LABELS[META_ALIASES[k] ?? k];
  if (label) return label(value);
  const name = rawKey.trim().replace(/_/g, ' ');
  return `${name.charAt(0).toUpperCase()}${name.slice(1)}: ${value}`;
}

const ASSET_LABEL: Record<string, string> = { VIDEO: 'video', PDF: 'notes', QUIZ: 'quiz', QUESTION_SET: 'practice set' };

function formatDuration(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.round((secs % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m} min`;
}

// ─── DB fetch ────────────────────────────────────────────────────────────────
// cache(): generateMetadata and the page share one DB round-trip per request.
const getCourse = cache(async (slug: string) => {
  try {
    return await prisma.course.findUnique({
      where: { slug, isPublished: true },
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        shortDesc: true,
        difficulty: true,
        price: true,
        comparePrice: true,
        isFree: true,
        objectives: true,
        requirements: true,
        tags: true,
        program: { select: { name: true, slug: true } },
        modules: {
          where: { isPublished: true },
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            title: true,
            assets: {
              where: { isPublished: true },
              orderBy: { sortOrder: 'asc' },
              select: {
                id: true,
                title: true,
                assetType: true,
                isFree: true,
                videoDuration: true,
              },
            },
          },
        },
        instructors: {
          orderBy: { isPrimary: 'desc' },
          take: 1,
          select: {
            instructor: {
              select: {
                name: true,
                title: true,
                bio: true,
                avatarUrl: true,
                credentials: true,
              },
            },
          },
        },
        _count: { select: { enrollments: true } },
      },
    });
  } catch {
    return null;
  }
});

// ─── Metadata ────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) return { title: 'Course Not Found', robots: { index: false } };
  return pageMetadata({
    title: course.title,
    description: courseDescription(course),
    hasRouteOgImage: true,
    path: ROUTES.course(course.slug),
  });
}

function courseDescription(course: { shortDesc: string | null; description: string; title: string }) {
  return (
    toPlainText(course.shortDesc) ||
    toPlainText(course.description) ||
    `${course.title}: online course with live tutoring from Delta Tutors for US & Canadian students.`
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourse(slug);
  if (!course) notFound();

  const price = Number(course.price);
  const comparePrice = course.comparePrice ? Number(course.comparePrice) : null;
  const priceLabel = course.isFree ? 'Free' : formatPrice(price).replace(/\.00$/, '');
  const instructor = course.instructors[0]?.instructor ?? null;
  const modules = course.modules;
  const { descText, meta } = parseMeta(course.description);
  const includes = Object.entries(meta).map(([k, v]) => includeLabel(k, v));

  const priceCard = (
    <div className="flex flex-col gap-3 border border-divider bg-neutral-100 p-7">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="font-heading text-5xl leading-none tabular-nums">{priceLabel}</span>
        {!course.isFree && comparePrice && comparePrice > price && (
          <span className="text-neutral-700 line-through tabular-nums">{formatPrice(comparePrice).replace(/\.00$/, '')}</span>
        )}
      </div>
      <span className="text-sm text-neutral-700">{course.isFree ? 'Free to enrol' : 'One-time payment · secure checkout by Stripe'}</span>
      <EnrollButton courseId={course.id} isFree={course.isFree} />
      <ContactModalButton preset="advisor" defaultCourse={course.title} variant="siteSecondary" size="siteSm">
        Ask a question first
      </ContactModalButton>
      {includes.length > 0 && (
        <ul className="m-0 mt-2 list-none border-b border-divider p-0 text-sm">
          {includes.map((item) => (
            <li key={item} className="border-t border-divider py-2">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <>
      <JsonLd
        data={courseJsonLd({
          title: course.title,
          slug: course.slug,
          description: courseDescription(course),
          price,
          isFree: course.isFree,
          instructorName: instructor?.name,
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Courses', path: ROUTES.courses },
          { name: course.title, path: ROUTES.course(course.slug) },
        ]}
      />

      <div className="container-site grid items-start gap-16 pb-24 pt-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-[18px]">
          <span className="tag tag-accent self-start">{course.program.name}</span>
          <h1 className="m-0 font-heading text-[clamp(40px,5vw,60px)] font-normal leading-[1.04]">{course.title}</h1>
          {course.shortDesc && <p className="lead">{course.shortDesc}</p>}

          {/* On phones the price card sits under the intro instead of the sidebar */}
          <div className="lg:hidden">{priceCard}</div>

          {course.objectives.length > 0 && (
            <>
              <h2 className="mb-0 mt-8 font-heading text-[32px] font-normal">What you&apos;ll learn</h2>
              <ul className="m-0 grid list-none gap-x-8 p-0 sm:grid-cols-2">
                {course.objectives.map((o) => (
                  <li key={o} className="border-t border-divider py-2.5">
                    {o}
                  </li>
                ))}
              </ul>
            </>
          )}

          {modules.length > 0 && (
            <>
              <h2 className="mb-0 mt-8 font-heading text-[32px] font-normal">What&apos;s inside</h2>
              <div className="border-b border-divider">
                {modules.map((m, i) => (
                  <details key={m.id} className="group border-t border-divider py-4" open={i === 0}>
                    <summary className="flex flex-wrap items-baseline justify-between gap-x-4 font-heading text-[22px]">
                      <span>{m.title}</span>
                      <span className="font-body text-[15px] text-neutral-700">
                        {m.assets.length} {m.assets.length === 1 ? 'lesson' : 'lessons'}
                      </span>
                    </summary>
                    <ul className="m-0 mt-2.5 list-none p-0 text-[15px]">
                      {m.assets.map((a) => (
                        <li key={a.id} className="flex justify-between gap-4 py-1.5 text-neutral-800">
                          <span>
                            {a.title}
                            {a.isFree && <span className="tag tag-accent ml-2 align-middle">Free preview</span>}
                          </span>
                          <span className="shrink-0 text-neutral-700">
                            {a.videoDuration ? formatDuration(a.videoDuration) : ASSET_LABEL[a.assetType] ?? ''}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </>
          )}

          {course.requirements.length > 0 && (
            <>
              <h2 className="mb-0 mt-8 font-heading text-[32px] font-normal">Requirements</h2>
              <ul className="m-0 list-disc space-y-1.5 pl-5">
                {course.requirements.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </>
          )}

          {descText && (
            <>
              <h2 className="mb-0 mt-8 font-heading text-[32px] font-normal">About this course</h2>
              <div className="rich-content max-w-none text-[17px] leading-[1.7]" dangerouslySetInnerHTML={{ __html: descText }} />
            </>
          )}

          {instructor && (
            <>
              <h2 className="mb-0 mt-8 font-heading text-[32px] font-normal">Your instructor</h2>
              <div className="flex items-start gap-5">
                <Plate src={instructor.avatarUrl ?? undefined} alt={instructor.name} sizes="96px" unoptimized className="h-24 w-24 flex-none" />
                <div className="min-w-0">
                  <div className="font-heading text-2xl">{instructor.name}</div>
                  {instructor.title && <div className="text-neutral-700">{instructor.title}</div>}
                  {instructor.bio && (
                    <div
                      className="rich-content mt-2 max-w-none text-[15px] text-neutral-800"
                      dangerouslySetInnerHTML={{ __html: instructor.bio }}
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="sticky top-[calc(var(--nav-height)+40px)] hidden lg:block">{priceCard}</aside>
      </div>
    </>
  );
}
