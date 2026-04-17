import type { Metadata } from 'next';
import CareersClient from './CareersClient';

export const metadata: Metadata = {
  title: 'Careers | Voice of Healthcare',
  description: 'Join the Voice of Healthcare team. Explore open positions and be part of a mission-driven platform advancing healthcare.',
};

export default function CareersPage() {
  return <CareersClient />;
}
