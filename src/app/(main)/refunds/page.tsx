import { LegalPage, legalMetadata } from '@/components/site/LegalPage';

export const metadata = legalMetadata('refunds');

export default function Page() {
  return <LegalPage doc="refunds" />;
}
