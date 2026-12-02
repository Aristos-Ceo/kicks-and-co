import type { Metadata } from 'next';
import PageShell from '@/components/page-shell';
import SizeGuideExperience from '@/components/size-guide-experience';

export const metadata: Metadata = { title: 'Size guide | Kicks and Co.', description: 'A practical foot measurement and general EU size reference from Kicks and Co.' };

export default function SizeGuidePage() {
  return <PageShell><SizeGuideExperience /></PageShell>;
}
