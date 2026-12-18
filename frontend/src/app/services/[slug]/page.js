import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { SERVICES_DATA, SERVICE_SLUGS, getServiceBySlug } from '@/features/services/services-data';
import { ServiceDetailView } from '@/features/services/service-detail-view';
import productsData from '@/features/products/products-data.json';

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: service.title,
    description: service.subtitle,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      url: `/services/${service.slug}`,
      title: `${service.title} | ZXI Interiors and Contracting`,
      description: service.subtitle,
      images: [service.heroImage.src],
    },
  };
}

export default function ServicePage({ params }) {
  return (
    <Suspense fallback={<main aria-busy="true" className="min-h-screen bg-[#F5F0E7]" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }) {
  const { slug } = await params;
  const index = SERVICES_DATA.findIndex((item) => item.slug === slug);
  if (index < 0) {
    notFound();
  }

  const service = SERVICES_DATA[index];
  const nextServiceItem = SERVICES_DATA[(index + 1) % SERVICES_DATA.length];
  const nextService = { slug: nextServiceItem.slug, title: nextServiceItem.title };
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://zxi.ae/services/${service.slug}#service`,
    name: service.title,
    description: service.subtitle,
    url: `https://zxi.ae/services/${service.slug}`,
    image: `https://zxi.ae${service.heroImage.src}`,
    provider: { '@id': 'https://zxi.ae/#organization' },
    areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'Country', name: 'United Arab Emirates' }],
  };

  return (
    <>
      <ServiceDetailView
        service={service}
        nextService={nextService}
        categories={service.slug === 'custom-furniture' ? productsData : []}
        logo={{ src: '/zxi_dubailogo_black.svg', width: 220, height: 80 }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    </>
  );
}
