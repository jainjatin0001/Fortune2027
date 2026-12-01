import type { Metadata } from 'next';
import { GuideIndex, guideIndexMetadata, type GuideParams } from '@/components/blog/GuideIndex';

// Search and filters come from the query string
export const dynamic = 'force-dynamic';

export async function generateMetadata({ searchParams }: { searchParams: Promise<GuideParams> }): Promise<Metadata> {
  return guideIndexMetadata(await searchParams);
}

export default async function AllGuidesPage({ searchParams }: { searchParams: Promise<GuideParams> }) {
  return <GuideIndex searchParams={await searchParams} />;
}
