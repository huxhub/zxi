import Image from 'next/image';
import Link from 'next/link';
import { SiteNav } from '@/components/layout/site-nav';
import { Footer } from '@/components/layout/footer';
import './page.css';

const PAGE_PATH = '/interior-fit-out-company-in-dubai';
const PAGE_URL = `https://zxi.ae${PAGE_PATH}`;

export const metadata = {
  title: 'Interior Fit-Out Company in Dubai | Residential & Commercial',
  description:
    'ZXI Interiors & Contracting is an interior fit-out company in Dubai delivering residential, villa, office, retail and F&B interiors from concept to turnkey handover.',
  keywords: [
    'Interior fit out company in Dubai',
    'Best interior design companies in Dubai',
    'Interior design company in Dubai',
    'commercial fit-out Dubai',
    'residential interior design Dubai',
    'turnkey interior contractor Dubai',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    url: PAGE_PATH,
    title: 'Interior Fit-Out Company in Dubai | ZXI Interiors & Contracting',
    description:
      'Creative design, practical space planning, quality materials and detailed execution for residential and commercial spaces across Dubai.',
    images: [
      {
        url: '/services/residential-luxury-villa-hero.webp',
        width: 1600,
        height: 900,
        alt: 'Contemporary residential interior in Dubai by ZXI Interiors & Contracting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interior Fit-Out Company in Dubai | ZXI Interiors & Contracting',
    description:
      'Residential and commercial interior design and fit-out solutions in Dubai.',
    images: ['/services/residential-luxury-villa-hero.webp'],
  },
};

const SOLUTIONS = [
  {
    number: '01',
    title: 'Residential Interior Fit-Out',
    text: 'Homes designed around your lifestyle, with practical layouts, refined finishes and thoughtful everyday comfort.',
    href: '/services/residential-interiors',
  },
  {
    number: '02',
    title: 'Luxury Villa Interior Design',
    text: 'Bespoke villa environments crafted with carefully selected materials, tailored joinery and layered lighting.',
    href: '/packages/residential-villa',
  },
  {
    number: '03',
    title: 'Office Interior Fit-Out',
    text: 'Productive workplaces with functional space planning, modern workstations, meeting rooms and welcoming receptions.',
    href: '/packages/office-fitout',
  },
  {
    number: '04',
    title: 'Retail Shop Interior Fit-Out',
    text: 'Customer-focused retail stores featuring strategic product displays, custom shelving and cohesive brand presence.',
    href: '/packages/retail-shops',
  },
  {
    number: '05',
    title: 'Restaurant & F&B Interior Fit-Out',
    text: 'Inviting dining environments balancing seating flow, atmosphere, lighting and durable front- and back-of-house execution.',
    href: '/packages/fb-shops',
  },
  {
    number: '06',
    title: 'Residential & Commercial Renovation',
    text: 'End-to-end upgrades across flooring, ceilings, lighting, partitions and wall finishes tailored to your property.',
    href: '/services/turnkey-contracting',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Style, Budget & Brief Assessment',
    text: 'We evaluate your preferred aesthetic, spatial goals, budget and timeline to establish a clear project foundation.',
  },
  {
    number: '02',
    title: 'Design, Layout & Material Selection',
    text: 'Our team develops tailored interior layouts, colour palettes, lighting plans and material specifications for your approval.',
  },
  {
    number: '03',
    title: 'Manufacture & Site Preparation',
    text: 'Once approved, we coordinate custom joinery fabrication, procurement, authority approvals and site readiness.',
  },
  {
    number: '04',
    title: 'Fit-Out Execution & Inspection',
    text: 'Meticulous on-site installation, finishing and multi-stage quality inspection ensure structured delivery aligned with your vision.',
  },
];

const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Tailored Interior Solutions',
    text: 'Every project starts from your preferences, property character, functional needs and brand or lifestyle goals.',
  },
  {
    number: '02',
    title: 'Residential & Commercial Expertise',
    text: 'Proven delivery across private villas, apartments, corporate offices, retail outlets and F&B destinations.',
  },
  {
    number: '03',
    title: 'Functional Space Planning',
    text: 'Practical layouts that maximize usable space while balancing comfort, circulation and visual clarity.',
  },
  {
    number: '04',
    title: 'Attention to Design Details',
    text: 'Cohesive execution across lighting, textures, materials and custom finishes—the hallmark of the best interior design companies in Dubai.',
  },
  {
    number: '05',
    title: 'Coordinated Project Execution',
    text: 'Single-team accountability linking design development, fabrication, approvals, installation and final handover.',
  },
  {
    number: '06',
    title: 'Client-Focused Approach',
    text: 'Transparent communication and clear milestones keep your requirements central at every stage.',
  },
];

const FEATURED_PROJECTS = [
  {
    title: 'City Walk',
    category: 'Residential',
    location: 'Dubai',
    image: '/interior-fitout/city-walk.webp',
    href: '/projects/city-walk',
    alt: 'Completed residential interior at City Walk in Dubai',
  },
  {
    title: 'Gemma',
    category: 'Retail',
    location: 'Dubai Design District',
    image: '/interior-fitout/gemma.webp',
    href: '/projects/gemma',
    alt: 'Gemma jewellery boutique interior fit-out in Dubai Design District',
  },
  {
    title: 'Plug Media',
    category: 'Commercial',
    location: 'Al Quoz, Dubai',
    image: '/interior-fitout/plug-media.webp',
    href: '/projects/plug-media',
    alt: 'Plug Media office reception interior fit-out in Al Quoz, Dubai',
  },
];

const PACKAGE_LINKS = [
  { title: 'Premium Residential', subtitle: 'Curated home fit-out tiers', href: '/packages/premium' },
  { title: 'Interior Design', subtitle: 'Concept, 3D visuals & drawings', href: '/packages/interior-design' },
  { title: 'Residential Interiors', subtitle: 'Villa & apartment design + build', href: '/packages/residential-villa' },
  { title: 'Office Fit-Out', subtitle: 'Complete workplace delivery', href: '/packages/office-fitout' },
  { title: 'Retail Fit-Out', subtitle: 'Stores & showroom environments', href: '/packages/retail-shops' },
  { title: 'F&B Fit-Out', subtitle: 'Restaurants, cafés & hospitality', href: '/packages/fb-shops' },
];

const FAQS = [
  {
    question: 'How to select the best interior fit out company in Dubai?',
    answer:
      'Review completed residential and commercial projects, evaluate design and execution capabilities, check material quality, and request an itemized scope and timeline before making your decision.',
  },
  {
    question: 'What services does an interior fit out company in Dubai provide?',
    answer:
      'Services typically include interior design, space planning, ceiling and flooring works, lighting, partitions, custom joinery, material selection, authority coordination, renovation and turnkey execution.',
  },
  {
    question: 'What is the cost of interior fit out in Dubai?',
    answer:
      'Costs depend on property size, design complexity, material specifications, custom joinery and site conditions. Working with an experienced interior design company in Dubai like ZXI Interiors & Contracting ensures a tailored scope aligned with your budget.',
  },
  {
    question: 'Is it possible to customize my interior design according to my preferences?',
    answer:
      'Yes. ZXI Interiors & Contracting creates fully customized interior solutions around your preferred style, colour palette, materials, furniture, lighting and functional needs across villas, offices, retail shops and restaurants.',
  },
  {
    question: 'Are office renovation and commercial renovation services offered by ZXI in Dubai?',
    answer:
      'Yes. As a commercial interior design and fit-out partner in Dubai, we deliver workspace and retail refurbishments including layout reconfiguration, flooring, ceiling upgrades, lighting and wall finishes tailored to your operational goals.',
  },
];

export default function InteriorFitOutDubaiPage() {
  const logo = { src: '/zxi_dubailogo_black.svg', width: 220, height: 80 };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Interior Fit-Out Company in Dubai | ZXI Interiors & Contracting',
        description:
          'Residential and commercial interior design and fit-out company in Dubai delivering luxury villas, offices, retail spaces and restaurants.',
        inLanguage: 'en-AE',
        about: { '@id': 'https://zxi.ae/#organization' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <SiteNav logo={logo} />

      <main id="main" className="min-h-screen bg-[#f6f5f1] text-neutral-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        {/* Hero — matches ServiceDetailView full-bleed photographic header */}
        <header className="relative min-h-[680px] h-[88svh] overflow-hidden bg-neutral-950 text-white" data-hero>
          <Image
            src="/services/residential-luxury-villa-hero.webp"
            alt="Contemporary residential interior fit-out in Dubai by ZXI Interiors & Contracting"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.78)_0%,rgba(0,0,0,.38)_60%,rgba(0,0,0,.14)_100%)]" />
          <div className="relative z-10 flex h-full max-w-[1600px] mx-auto items-end px-6 pb-12 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
            <div className="max-w-3xl">
              <p className="mb-4 sm:mb-5 text-[11px] sm:text-xs uppercase tracking-[.26em] text-white/75 font-medium">
                ZXI Interiors &amp; Contracting · Dubai
              </p>
              <h1 className="text-[32px] sm:text-[42px] lg:text-[55px] font-normal tracking-[-0.025em] leading-[1.14] text-white">
                Interior Fit Out Company in Dubai for Residential &amp; Commercial Spaces.
              </h1>
              <p className="mt-5 sm:mt-6 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base font-light">
                Redefine your space with practical space planning, quality materials and detailed execution across luxury villas, modern offices, retail shops and restaurants.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-6 bg-[#E8DDCC] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#DCD0BE]"
                >
                  Get a Free Estimate <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-5 border border-white/40 px-6 py-4 text-[11px] font-medium uppercase tracking-[.16em] text-white transition-colors hover:bg-white/10"
                >
                  Explore Packages <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* 01 / Approach & Overview */}
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <section className="py-14 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-12 border-b border-neutral-300" aria-labelledby="fitout-intro-title">
            <div className="lg:col-span-4 mb-6 lg:mb-0">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                The approach
              </p>
              <h2
                id="fitout-intro-title"
                className="mt-4 text-3xl sm:text-4xl font-normal tracking-[-.035em] leading-[1.15] text-neutral-900"
              >
                Creating exceptional experiences through thoughtful design.
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 text-sm sm:text-base leading-relaxed text-neutral-600">
              <p>
                At <strong className="font-medium text-neutral-900">ZXI Interiors &amp; Contracting</strong>, every space begins with understanding the people who use it—their lifestyle, operational workflow and aesthetic preferences. As a dedicated interior fit out company in Dubai, we combine contemporary design with practical planning to turn your vision into reality.
              </p>
              <p>
                From luxury villa interiors and contemporary living spaces to professional offices, retail stores and F&amp;B venues, we align spatial design, illumination, colour palettes and materials so every project reflects your purpose and identity—whether new build or renovation.
              </p>
            </div>
          </section>

          {/* 02 / Comprehensive Fit-Out Solutions */}
          <section className="py-14 sm:py-20" aria-labelledby="fitout-solutions-title">
            <div className="mb-10 sm:mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                  Interior solutions
                </p>
                <h2
                  id="fitout-solutions-title"
                  className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
                >
                  Comprehensive fit-out solutions for every space.
                </h2>
              </div>
              <Link
                href="/services"
                prefetch={false}
                className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.16em] text-neutral-900 hover:text-neutral-600 transition-colors"
              >
                Explore all services <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <ol className="fitout-index">
              {SOLUTIONS.map((item) => (
                <li key={item.number}>
                  <Link href={item.href} prefetch={false} className="fitout-index-row fitout-index-link">
                    <h3 className="fitout-index-title">{item.title}</h3>
                    <p className="fitout-index-description">{item.text}</p>
                    <span className="fitout-index-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Architectural Feature Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 bg-[#282722] text-[#f3f1eb]">
          <div className="relative lg:col-span-6 min-h-[380px] sm:min-h-[520px]">
            <Image
              src="/projects/city-walk/01.jpg"
              alt="City Walk residential interior fit-out completed by ZXI Interiors & Contracting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
            <p className="text-[10px] uppercase tracking-[.24em] text-[#f3f1eb]/60">
              Function &amp; presence
            </p>
            <blockquote className="mt-5 text-2xl sm:text-3xl lg:text-4xl font-light leading-[1.2] tracking-[-.03em] text-[#f3f1eb]">
              “An interior should be as practical as it is beautiful—built with precision from spatial plan to final finish.”
            </blockquote>
            <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#f3f1eb]/75">
              Our integrated fit-out teams unite creative design direction, custom joinery craftsmanship and disciplined site coordination across residential and commercial properties in Dubai.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-6 bg-[#E8DDCC] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#DCD0BE]"
              >
                Get a Free Estimate <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 03 / Fit-Out Process */}
        <section className="border-b border-neutral-300 bg-[#efede6]" aria-labelledby="fitout-process-title">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 mb-10 lg:mb-0">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                Our fit-out process
              </p>
              <h2
                id="fitout-process-title"
                className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
              >
                From concept to completion.
              </h2>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-neutral-600">
                Structured planning and clear communication define every successful interior design company in Dubai project, guiding your brief seamlessly from initial concept through inspection and handover.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-6 bg-[#282722] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#f3f1eb] transition-colors hover:bg-neutral-800"
                >
                  Let’s Discuss Your Project <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-7 border-t border-neutral-400/60 divide-y divide-neutral-300">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-6 sm:py-7">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-normal tracking-[-.03em] text-neutral-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          {/* 04 / Why Choose ZXI */}
          <section className="py-14 sm:py-20 border-b border-neutral-300" aria-labelledby="fitout-why-title">
            <div className="mb-10 sm:mb-12 max-w-3xl">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                Why choose ZXI
              </p>
              <h2
                id="fitout-why-title"
                className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
              >
                Choosing the right interior partner makes every detail count.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
                Recognized among the best interior design companies in Dubai for disciplined execution, ZXI Interiors &amp; Contracting delivers spaces aligned with your vision, quality benchmarks and schedule.
              </p>
            </div>

            <ol className="fitout-index">
              {DIFFERENTIATORS.map((item) => (
                <li key={item.number} className="fitout-index-row fitout-reason-row">
                  <h3 className="fitout-index-title">{item.title}</h3>
                  <p className="fitout-index-description">{item.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 05 / Projects & Packages Directory */}
          <section className="py-14 sm:py-20 border-b border-neutral-300" aria-labelledby="fitout-projects-title">
            <div className="mb-10 sm:mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                  Portfolio &amp; packages
                </p>
                <h2
                  id="fitout-projects-title"
                  className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
                >
                  Explore our Dubai work &amp; starting packages.
                </h2>
              </div>
              <Link
                href="/projects"
                prefetch={false}
                className="inline-flex items-center gap-4 bg-[#E8DDCC] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#DCD0BE]"
              >
                Explore All Projects <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <ol className="fitout-index fitout-projects">
              {FEATURED_PROJECTS.map((project) => (
                <li key={project.title}>
                  <Link href={project.href} prefetch={false} className="fitout-project-row fitout-index-link">
                    <span className="fitout-project-image">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 640px) 35vw, (max-width: 1024px) 28vw, 300px"
                        className="object-cover"
                        unoptimized
                      />
                    </span>
                    <span className="fitout-project-info">
                      <span className="fitout-project-meta">{project.category} · {project.location}</span>
                      <span className="fitout-index-title">{project.title}</span>
                    </span>
                    <span className="fitout-index-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-12 pt-10 border-t border-neutral-300">
              <p className="mb-5 text-[10px] uppercase tracking-[.24em] text-neutral-500">
                Fit-out &amp; design packages
              </p>
              <ul className="fitout-index fitout-packages">
                {PACKAGE_LINKS.map((pkg) => (
                  <li key={pkg.href}>
                    <Link href={pkg.href} prefetch={false} className="fitout-index-row fitout-index-link">
                      <span className="fitout-index-title">{pkg.title}</span>
                      <span className="fitout-index-description">{pkg.subtitle}</span>
                      <span className="fitout-index-arrow" aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 06 / Frequently Asked Questions */}
          <section className="py-14 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-12" aria-labelledby="fitout-faq-title">
            <div className="lg:col-span-4 mb-8 lg:mb-0">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                Good to know
              </p>
              <h2
                id="fitout-faq-title"
                className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-.035em] leading-[1.12] text-neutral-900"
              >
                Frequently asked questions.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                Answers to common questions about interior fit-out timelines, customization, scope and project estimates in Dubai.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-neutral-300 divide-y divide-neutral-300">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group py-5 sm:py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <div className="flex items-start gap-4">
                      <span className="text-base sm:text-lg font-normal text-neutral-900">
                        {faq.question}
                      </span>
                    </div>
                    <span className="text-xl leading-none text-neutral-500 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-6 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Closing Sand CTA Banner — exact match to ServiceDetailView */}
          <section className="mb-10 flex flex-col gap-8 bg-[#E8DDCC] px-6 py-10 text-[#282722] border border-[#D4C8B9] rounded-none sm:mb-16 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:py-14">
            <div className="max-w-xl">
              <p className="text-[10px] uppercase tracking-[.24em] text-[#5C574E] font-semibold">
                Start your project
              </p>
              <h2 className="mt-4 text-3xl tracking-[-.045em] text-[#282722] sm:text-4xl">
                Ready to transform your space with ZXI Interiors &amp; Contracting?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C574E]">
                Describe your home, villa, office, retail shop or restaurant project and our team will help you move forward with a tailored estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex w-fit items-center gap-6 border-0 bg-[#282722] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#F5F0E7] transition-colors hover:bg-neutral-800"
              >
                Request a Free Consultation <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="tel:+971565499766"
                className="inline-flex w-fit items-center gap-4 border border-[#282722]/30 bg-[#F5F0E7] px-5 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#F7F3ED]"
              >
                Call Us
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer logo={logo} />
    </>
  );
}
