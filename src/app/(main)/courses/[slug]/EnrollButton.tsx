'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthPopup } from '@/components/site/useAuthPopup';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactModal } from '@/components/shared/ContactModal';
import { ROUTES } from '@/constants';

interface Props {
  courseId: string;
  /** Pre-fills the contact pop-up for paid courses. */
  courseTitle: string;
  isFree: boolean;
  className?: string;
}

/**
 * Free course: enrol (sign-up/sign-in pop-up first if needed) and go to the dashboard.
 * Paid course: "Enroll now" opens the contact pop-up for that course; no Stripe checkout from the site for now.
 */
export function EnrollButton({ courseId, courseTitle, isFree, className }: Props) {
  const router = useRouter();
  const { requireAuth, openAuth } = useAuthPopup();
  const [loading, setLoading] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  async function handleEnroll() {
    if (!isFree) {
      setContactOpen(true);
      return;
    }
    if (!requireAuth()) return;
    setLoading(true);
    try {
      const res = await fetch(ROUTES.api.enrollment, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId }),
      });
      if (res.status === 401) { openAuth(); return; }
      if (res.ok) router.push(ROUTES.dashboardCourses);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button onClick={handleEnroll} disabled={loading} variant="sitePrimary" size="site" className={className ?? 'w-full'}>
        {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" /> : isFree ? 'Enroll for free' : 'Enroll now'}
      </Button>
      {!isFree && <ContactModal open={contactOpen} onOpenChange={setContactOpen} preset="advisor" defaultCourse={courseTitle} />}
    </>
  );
}
