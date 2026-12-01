'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthPopup } from '@/components/site/useAuthPopup';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants';

interface Props {
  courseId: string;
  isFree: boolean;
  className?: string;
}

/** Free course: enrol and go to the dashboard. Paid: Stripe checkout. Signed out: sign-up/sign-in pop-up. */
export function EnrollButton({ courseId, isFree, className }: Props) {
  const router = useRouter();
  const { requireAuth, openAuth } = useAuthPopup();
  const [loading, setLoading] = useState(false);

  async function handleEnroll() {
    if (!requireAuth()) return;
    setLoading(true);
    try {
      if (isFree) {
        const res = await fetch(ROUTES.api.enrollment, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ courseId }),
        });
        if (res.status === 401) { openAuth(); return; }
        if (res.ok) router.push(ROUTES.dashboardCourses);
        return;
      }

      const res = await fetch(ROUTES.api.checkout, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'course', courseId }),
      });
      if (res.status === 401) { openAuth(); return; }
      const data = await res.json();
      if (res.ok && data.url) window.location.assign(data.url);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button onClick={handleEnroll} disabled={loading} variant="sitePrimary" size="site" className={className ?? 'w-full'}>
      {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" /> : isFree ? 'Enroll for free' : 'Enroll now'}
    </Button>
  );
}
