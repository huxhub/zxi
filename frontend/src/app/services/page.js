import { ServicesIndexView } from '@/features/services/services-index-view';
import { SERVICES_DATA } from '@/features/services/services-data';

export const metadata = {
  title: 'Interior Design & Fitout Services',
  description:
    'Comprehensive interior disciplines: commercial fitouts, residential villas, turnkey contracting, custom millwork, and hospitality spaces in the UAE.',
  alternates: { canonical: '/services' },
  openGraph: {
    url: '/services',
    title: 'Interior Design & Fitout Disciplines | ZXI Interiors and Contracting',
    description:
      'Turnkey commercial, residential, joinery, and architectural services delivered with precision across Dubai and the UAE.',
  },
};

export default function ServicesPage() {
  const services = SERVICES_DATA.map(({ slug, title, heroImage }) => ({ slug, title, heroImage }));
  return <ServicesIndexView logo={{ src: '/zxi_dubailogo_black.svg', width: 220, height: 80 }} services={services} />;
}
