import { ROUTES, SAT_SECTIONS } from '@/constants';
import type { PracticeSkill } from '@/content/sat-free-courses';

/** Free practice page with this skill preselected. */
export function practiceHref(skill: PracticeSkill) {
  const section = SAT_SECTIONS.find((s) => s.skills.some((k) => k.key === skill));
  return section ? ROUTES.satPracticeSkill(section.key, skill) : ROUTES.satPractice;
}

/** Display name of a practice skill ("Algebra"). */
export const practiceSkillName = (skill: PracticeSkill) =>
  SAT_SECTIONS.flatMap((s) => s.skills).find((k) => k.key === skill)?.name ?? skill;
