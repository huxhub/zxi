import { PackagesIndexView } from '@/features/packages/packages-index-view';
import { PACKAGE_INDEX } from '@/features/packages/packages-data';

export const metadata = {
  title: 'Interior Packages',
  description: 'Clear residential, office, F&B and interior design packages from ZXI.',
  alternates: { canonical: '/packages' },
  openGraph: {
    url: '/packages',
    title: 'Interior Packages | ZXI Interiors and Contracting',
    description: 'Clear residential, office, F&B and interior design packages from ZXI.',
  },
};

export default function PackagesPage() {
  const items = PACKAGE_INDEX.map(({ slug, title, image, audience }) => ({ slug, title, image, audience }));
  return <PackagesIndexView items={items} />;
}
