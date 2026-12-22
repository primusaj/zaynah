import type { Metadata } from 'next';
import AccountPage from '@/components/AccountPage';

export const metadata: Metadata = {
  title: 'My Account | ZAYNAH',
  description:
    'Manage your ZAYNAH client profile, saved 3D ring studies, recently viewed pieces, and private concierge appointments.',
  openGraph: {
    title: 'My Account | ZAYNAH',
    description:
      'Manage your ZAYNAH client profile, saved 3D ring studies, recently viewed pieces, and private concierge appointments.',
  },
};

export default function Page() {
  return <AccountPage />;
}
