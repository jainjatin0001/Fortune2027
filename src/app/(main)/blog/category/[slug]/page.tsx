import type { Metadata } from 'next';
import { GuideIndex, guideIndexMetadata, type GuideParams } from '@/components/blog/GuideIndex';

// Search, sort and paging come from the query string
export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<GuideParams> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  return guideIndexMetadata(sp, slug);
}

/** One guide topic, e.g. /blog/category/sat-prep. */
export default async function GuideCategoryPage({ params, searchParams }: Props) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  return <GuideIndex searchParams={sp} topicFromPath={slug} />;
}
