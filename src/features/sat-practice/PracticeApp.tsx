'use client';

import { useEffect, useRef } from 'react';
import { Stepper } from '@/components/site/Stepper';
import { AuthGateLink } from '@/components/site/AuthGateLink';
import { ContactModalButton } from '@/components/shared/ContactModalButton';
import { ROUTES, SAT_PRACTICE, SAT_SECTIONS } from '@/constants';
import { EXAMS } from '@/lib/exams';
import { usePracticeSession, skillName } from './usePracticeSession';
import { SkillPicker } from './SkillPicker';
import { QuestionPlayer } from './QuestionPlayer';
import { PracticeResults } from './PracticeResults';
import type { SkillCourse } from '@/content/sat-free-courses';

const STEP = { choose: 0, answer: 1, results: 2 } as const;
const CTA = SAT_PRACTICE.ctaStrip;

/**
 * Free SAT practice: choose a skill → answer a set → results. No sign-up needed.
 * `skillCourses` (from the server) links each skill to its free course on the results screen.
 */
export function PracticeApp({ skillCourses }: { skillCourses: Record<string, SkillCourse> }) {
  const session = usePracticeSession();
  const { phase, section, skill, difficulty } = session.state;
  const top = useRef<HTMLDivElement>(null);
  const step = STEP[phase];

  // Moving between steps: bring the top of the card into view (not on first render)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [phase]);

  const setName = skill === 'all' ? SAT_PRACTICE.picker.allSkills(SAT_SECTIONS.find((s) => s.key === section)!) : skillName(skill);
  const level = SAT_PRACTICE.difficulties.find((d) => d.key === difficulty)!.label;
  const aside = phase === 'answer' ? `${setName} · ${level}` : SAT_PRACTICE.stepOf(step + 1, SAT_PRACTICE.stepper.length);

  return (
    <div ref={top} className="scroll-mt-24">
      <div className="border border-divider bg-bg shadow-md">
        <Stepper steps={SAT_PRACTICE.stepper} current={step} aside={aside} />
        {phase === 'choose' && <SkillPicker session={session} />}
        {phase === 'answer' && <QuestionPlayer session={session} />}
        {phase === 'results' && <PracticeResults session={session} skillCourses={skillCourses} />}
      </div>

      {/* Results has its own "What to do next" cards; elsewhere keep the main next steps one line away */}
      {phase !== 'results' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-[15px]">
          <p className="m-0 text-sm text-neutral-700">{phase === 'answer' ? SAT_PRACTICE.player.disclaimer : CTA.text}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <AuthGateLink href={EXAMS.sat.mockTestPath}>{CTA.mock}</AuthGateLink>
            <AuthGateLink href={ROUTES.dashboardQuizzes}>{CTA.quizzes}</AuthGateLink>
            <ContactModalButton preset="advisor" defaultCourse="SAT" variant="siteSecondary" size="siteSm">
              {CTA.consult}
            </ContactModalButton>
          </div>
        </div>
      )}
    </div>
  );
}
