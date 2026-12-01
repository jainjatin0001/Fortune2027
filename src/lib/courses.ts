import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

export type ProgramKey = 'sat' | 'act' | 'ap' | 'coding';

/** How each public page finds its program's courses (programs are admin-managed, so match on slug or name). */
const PROGRAM_WHERE: Record<ProgramKey, Prisma.ProgramWhereInput> = {
  sat: { OR: [{ slug: { contains: 'sat' } }, { name: { contains: 'SAT' } }] },
  act: { OR: [{ slug: { contains: 'act' } }, { name: { contains: 'ACT' } }] },
  ap: { OR: [{ slug: { startsWith: 'ap' } }, { name: { contains: 'AP' } }] },
  coding: { OR: [{ slug: { contains: 'cod' } }, { name: { contains: 'oding' } }] },
};

export type CourseSummary = { slug: string; title: string; shortDesc: string | null; price: number; isFree: boolean };

/** Published courses for one program, featured first. Returns [] if the DB is unreachable so the page still renders. */
export async function getProgramCourses(program: ProgramKey, take = 6): Promise<CourseSummary[]> {
  try {
    const rows = await prisma.course.findMany({
      where: { isPublished: true, program: PROGRAM_WHERE[program] },
      select: { slug: true, title: true, shortDesc: true, price: true, isFree: true },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }],
      take,
    });
    return rows.map((c) => ({ ...c, price: Number(c.price) }));
  } catch {
    return [];
  }
}

/** Public catalogue groups, keyed like the existing ?category= URLs. */
export const COURSE_GROUPS = [
  { key: 'SAT_PREP', label: 'SAT' },
  { key: 'ACT_PREP', label: 'ACT' },
  { key: 'AP_EXAM', label: 'AP' },
  { key: 'CODING', label: 'Coding' },
  { key: 'HIGH_SCHOOL', label: 'High school' },
] as const;
export type CourseGroup = (typeof COURSE_GROUPS)[number]['key'] | 'OTHER';

function groupOf(programSlug: string): CourseGroup {
  const s = programSlug.toLowerCase();
  if (s.includes('sat')) return 'SAT_PREP';
  if (s.includes('act')) return 'ACT_PREP';
  if (s.startsWith('ap') || s.includes('-ap')) return 'AP_EXAM';
  if (s.includes('cod')) return 'CODING';
  if (s.includes('high') || s.includes('school')) return 'HIGH_SCHOOL';
  return 'OTHER';
}

/** Every published course with its catalogue group, featured first. */
export async function getCatalogue(): Promise<(CourseSummary & { group: CourseGroup })[]> {
  try {
    const rows = await prisma.course.findMany({
      where: { isPublished: true },
      select: { slug: true, title: true, shortDesc: true, price: true, isFree: true, program: { select: { slug: true } } },
      orderBy: [{ isFeatured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
    return rows.map(({ program, ...c }) => ({ ...c, price: Number(c.price), group: groupOf(program.slug) }));
  } catch {
    return [];
  }
}

