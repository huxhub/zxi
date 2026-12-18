'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const DEFAULT_PROJECT_TITLES = [
  { title: 'Samsara Tribe Yoga', category: 'Hospitality fitout' },
  { title: 'Ikigai Pilates Studio', category: 'Studio fitout' },
  { title: 'City Walk', category: 'Residential fitout' },
  { title: 'Gemma', category: 'Retail fitout' },
  { title: 'Nora', category: 'Retail fitout' },
  { title: 'Plug Media', category: 'Commercial fitout' },
  { title: 'MBR Kitchen', category: 'Residential fitout' },
  { title: 'Mr. Khalid Villa', category: 'Villa interiors' },
];


export function SiteNav({ logo, projects = [], onSelectProject, onNavigate, darkAtTop = false }) {
  const pathname = usePathname();
  const router = useRouter();
  const dialog = useRef(null);
  const header = useRef(null);
  const [open, setOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [packagesOpen, setPackagesOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const hero =
      document.getElementById('home') ||
      document.querySelector('.contact-hero') ||
      document.querySelector('main > header.relative') ||
      document.querySelector('[data-hero]');

    if (hero) {
      const updateFromHero = () => {
        setIsPastHero(hero.getBoundingClientRect().bottom <= 70);
      };
      updateFromHero();
      const observer = new IntersectionObserver(
        ([entry]) => setIsPastHero(entry.boundingClientRect.bottom <= 70),
        { rootMargin: '-70px 0px 0px 0px', threshold: 0 }
      );
      observer.observe(hero);
      window.addEventListener('resize', updateFromHero, { passive: true });
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', updateFromHero);
      };
    }

    let rafId = 0;
    const checkScroll = () => {
      rafId = 0;
      setIsPastHero(window.scrollY > 40);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(checkScroll);
    };
    checkScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Keep sticky controls below the actual header at every responsive size.
  useEffect(() => {
    let lastHeight = -1;
    const updateHeight = () => {
      if (!header.current) return;
      const nextHeight = Math.ceil(header.current.getBoundingClientRect().height);
      if (nextHeight === lastHeight) return;
      lastHeight = nextHeight;
      document.documentElement.style.setProperty('--site-header-height', `${nextHeight}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    if (header.current) observer.observe(header.current);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--site-header-height');
    };
  }, []);

  const projectList = projects && projects.length > 0 ? projects : DEFAULT_PROJECT_TITLES;

  const close = () => {
    dialog.current?.close();
    setOpen(false);
  };

  const handleLinkClick = (id) => {
    close();
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const routes = { home: '/', portfolio: '/projects', services: '/services', contact: '/contact' };
    router.push(routes[id] || `/#${id}`);
  };

  const handleProjectClick = (project) => {
    close();
    if (onSelectProject) {
      onSelectProject(project);
    }
  };

  const toggleServices = () => {
    setServicesOpen((expanded) => {
      const next = !expanded;
      if (next) setPackagesOpen(false);
      return next;
    });
  };

  const togglePackages = () => {
    setPackagesOpen((expanded) => {
      const next = !expanded;
      if (next) setServicesOpen(false);
      return next;
    });
  };

  const isDarkNav = pathname === '/' && !isPastHero;
  const currentLogoSrc = isDarkNav ? '/zxi_dubailogo1.svg' : '/zxi_dubailogo_black.svg';

  return (
    <>
      {/* Top Header: transparent over the home hero, then a lightly compact white bar. */}
      <header
        ref={header}
        className={`fixed top-0 inset-x-0 z-40 flex w-full items-center justify-between px-6 transition-all duration-300 pointer-events-auto sm:px-10 md:px-14 ${isDarkNav ? 'home-hero-nav border-transparent bg-transparent py-3 md:py-4' : isPastHero ? 'border-neutral-200 bg-white py-2 md:py-3' : 'border-neutral-200 bg-white py-3 md:py-4'} border-b`}
      >
        <a
          href="#home"
          aria-label="ZXI home"
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          <Image
            src={currentLogoSrc}
            alt="ZXI Interiors and Contracting"
            width={367}
            height={72}
            priority
            style={{ height: 'auto' }}
            className={`block h-auto object-contain transition-all duration-300 group-hover:opacity-80 ${isPastHero ? 'w-[130px] sm:w-[145px] md:w-[160px]' : 'w-[140px] sm:w-[155px] md:w-[170px]'}`}
          />
        </a>

        {/* Minimal Two-Line Hamburger Button */}
        <button
          className={`group flex items-center justify-end gap-3 p-1 cursor-pointer transition-colors hover:opacity-70 focus:outline-none nav-menu-btn ${isPastHero ? 'h-9 md:h-10' : 'h-10 md:h-11'} ${isDarkNav ? 'text-white' : 'text-neutral-900'}`}
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="navigation-panel"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] nav-menu-text">Menu</span>
          <span className="flex flex-col items-end gap-[6px] nav-menu-bars" aria-hidden="true">
            <span
              className={`block h-[2px] w-8 nav-menu-bar-top transition-all duration-300 ${isDarkNav ? 'bg-white' : 'bg-neutral-900'
                }`}
            />
            <span
              className={`block h-[2px] w-5 nav-menu-bar-bottom transition-all duration-300 group-hover:w-8 ${isDarkNav ? 'bg-white' : 'bg-neutral-900'
                }`}
            />
          </span>
        </button>
      </header>

      {/* Slide-over Drawer Menu Panel (Right Anchored) */}
      <dialog
        id="navigation-panel"
        ref={dialog}
        className="fixed inset-y-0 right-0 left-auto ml-auto mr-0 m-0 h-dvh w-[450px] max-w-[calc(100vw-24px)] border-0 bg-[#E8DDCC] p-0 text-[#282722] shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm z-50"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="h-full flex flex-col justify-between p-7 sm:p-9 md:p-11 relative bg-[#E8DDCC] text-[#282722] overflow-y-auto">
          {/* Top-Right Close Button */}
          <button
            className="absolute right-5 top-5 md:right-7 md:top-7 w-9 h-9 flex items-center justify-center text-[#282722] hover:text-[#5C574E] cursor-pointer transition-transform duration-200 hover:rotate-90 focus:outline-none"
            aria-label="Close navigation"
            onClick={close}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Nav Menu Links */}
          <nav className="main-drawer-nav flex flex-col gap-2.5 sm:gap-3 mt-7 md:mt-8" aria-label="Main navigation">
            <button
              onClick={() => handleLinkClick('home')}
              aria-current={pathname === '/' ? 'page' : undefined}
              className={`drawer-primary-link ${pathname === '/' ? 'is-active' : ''} text-left text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-[#282722] hover:text-[#5C574E] transition-colors cursor-pointer focus:outline-none`}
            >
              Home
            </button>

            {/* Portfolio with Link to /projects and Expandable Project Titles */}
            <div>
              <div className={`drawer-primary-row ${pathname.startsWith('/projects') ? 'is-active' : ''} w-full flex items-center justify-between group`}>
                <Link
                  href="/projects"
                  prefetch={false}
                  onClick={close}
                  aria-current={pathname.startsWith('/projects') ? 'page' : undefined}
                  className="text-left text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-[#282722] hover:text-[#5C574E] transition-colors cursor-pointer focus:outline-none"
                >
                  Portfolio
                </Link>
                <button
                  onClick={() => setPortfolioOpen(!portfolioOpen)}
                  aria-label="Toggle projects list"
                  className="hidden"
                >
                  <svg
                    className={`w-5 h-5 text-[#282722]/70 transition-transform duration-300 ${portfolioOpen ? 'rotate-180' : ''
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="1.8"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Sub-projects accordion dropdown */}
              {portfolioOpen && (
                <div className="grid transition-all duration-300 ease-in-out grid-rows-[1fr] opacity-100 mt-3 pt-2">
                  <div className="project-list-items overflow-hidden flex flex-col gap-2.5 pl-4 border-l-2 border-[#282722]/25 text-base sm:text-lg font-light text-[#282722]/75 max-h-56 overflow-y-auto">
                    <Link
                      href="/projects"
                      prefetch={false}
                      onClick={close}
                      className="text-left font-medium text-[#282722] hover:text-[#5C574E] transition-colors cursor-pointer focus:outline-none"
                    >
                      All Projects Page →
                    </Link>
                    {projectList.map((project, idx) => (
                      <button
                        key={`${project.title}-${idx}`}
                        onClick={() => handleProjectClick(project)}
                        className="text-left hover:text-[#282722] transition-colors cursor-pointer focus:outline-none flex items-center justify-between gap-3 group/item py-0.5"
                      >
                        <span className="truncate">{project.title}</span>
                        <span className="text-xs text-[#282722]/60 group-hover/item:text-[#282722] whitespace-nowrap">
                          {project.category || project.location}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className={`drawer-primary-row ${pathname.startsWith('/services') ? 'is-active' : ''} flex w-full items-center justify-between gap-1`}>
                <button
                  type="button"
                  onClick={toggleServices}
                  aria-expanded={servicesOpen}
                  aria-controls="navigation-services"
                  className="flex-1 text-left text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-[#282722] hover:text-[#5C574E] transition-colors cursor-pointer focus:outline-none"
                >
                  Services
                </button>
                <button
                  onClick={toggleServices}
                  aria-label="Toggle services list"
                  aria-expanded={servicesOpen}
                  aria-controls="navigation-services"
                  className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-[#282722]/70 transition-colors hover:text-[#282722] focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <svg
                    className={`h-4 w-4 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </div>
              <div id="navigation-services" inert={!servicesOpen} className={`grid transition-all duration-300 ease-out ${servicesOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden border-l border-[#282722]/25 pl-4">
                  <div className="flex flex-col gap-2.5 pb-1 text-[15px] leading-snug text-[#282722]/75 sm:text-[17px]">
                    <Link href="/services" prefetch={false} onClick={close} aria-current={pathname === '/services' ? 'page' : undefined} className="drawer-submenu-link w-fit font-medium text-[#282722] focus:outline-none">
                      All Services →
                    </Link>
                    {[
                      ['Commercial Fitouts', 'commercial-fitouts'],
                      ['Residential Interiors', 'residential-interiors'],
                      ['Turnkey Contracting', 'turnkey-contracting'],
                      ['Custom Furniture', 'custom-furniture'],
                      ['Hospitality & Wellness', 'hospitality-wellness'],
                    ].map(([label, slug]) => (
                      <Link key={slug} href={`/services/${slug}`} prefetch={false} onClick={close} aria-current={pathname === `/services/${slug}` ? 'page' : undefined} className="drawer-submenu-link w-fit focus:outline-none">
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className={`drawer-primary-row ${pathname.startsWith('/packages') ? 'is-active' : ''} flex w-full items-center justify-between gap-1`}>
                <button
                  type="button"
                  onClick={togglePackages}
                  aria-expanded={packagesOpen}
                  aria-controls="navigation-packages"
                  className="flex-1 text-left text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-[#282722] hover:text-[#5C574E] transition-colors cursor-pointer focus:outline-none"
                >
                  Packages
                </button>
                <button
                  onClick={togglePackages}
                  aria-label="Toggle packages list"
                  aria-expanded={packagesOpen}
                  aria-controls="navigation-packages"
                  className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-[#282722]/70 transition-colors hover:text-[#282722] focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <svg
                    className={`h-4 w-4 transition-transform duration-300 ${packagesOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </div>
              <div
                id="navigation-packages"
                inert={!packagesOpen}
                className={`grid transition-all duration-300 ease-out ${packagesOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden border-l border-[#282722]/25 pl-4">
                  <div className="flex flex-col gap-2.5 pb-1 text-[15px] leading-snug text-[#282722]/75 sm:text-[17px]">
                    <Link href="/packages" prefetch={false} onClick={close} aria-current={pathname === '/packages' ? 'page' : undefined} className="drawer-submenu-link w-fit font-medium text-[#282722] focus:outline-none">
                      All Packages →
                    </Link>
                    {[
                      ['Interior Design', 'interior-design'],
                      ['Retail Shops', 'retail-shops'],
                      ['Office Fit-Out', 'office-fitout'],
                      ['F&B Shops', 'fb-shops'],
                      ['Residential / Villa', 'residential-villa'],
                      ['Premium Residential', 'premium'],
                    ].map(([label, slug]) => (
                      <Link key={slug} href={`/packages/${slug}`} prefetch={false} onClick={close} aria-current={pathname === `/packages/${slug}` ? 'page' : undefined} className="drawer-submenu-link w-fit focus:outline-none">
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              prefetch={false}
              onClick={close}
              aria-current={pathname.startsWith('/blog') ? 'page' : undefined}
              className={`drawer-primary-link ${pathname.startsWith('/blog') ? 'is-active' : ''} text-left text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-[#282722] hover:text-[#5C574E] transition-colors cursor-pointer focus:outline-none`}
            >
              Blog
            </Link>

            <button
              onClick={() => handleLinkClick('contact')}
              aria-current={pathname.startsWith('/contact') ? 'page' : undefined}
              className={`drawer-primary-link ${pathname.startsWith('/contact') ? 'is-active' : ''} text-left text-lg sm:text-xl md:text-2xl font-normal tracking-tight text-[#282722] hover:text-[#5C574E] transition-colors cursor-pointer focus:outline-none`}
            >
              Contacts
            </button>
          </nav>

          {/* Bottom CTA Section */}
          <div className="mt-auto pt-8 border-t border-[#282722]/20 flex flex-col gap-4">
            <p className="text-xl sm:text-2xl font-normal text-[#282722] tracking-tight leading-snug">
              Let’s talk about your next project
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="tel:+971565499766"
                className="inline-flex items-center gap-2 bg-[#F5F0E7] text-[#282722] hover:bg-[#F7F3ED] text-[14px] font-semibold px-5 py-3.5 rounded-none border-0 transition-colors"
              >
                <span>Contact us</span>
                <span className="text-sm font-light" aria-hidden="true">
                  ↗
                </span>
              </a>
              <button
                onClick={() => handleLinkClick('contact')}
                className="inline-flex items-center justify-center bg-[#F5F0E7] text-[#282722] hover:bg-[#F7F3ED] text-[14px] font-semibold px-5 py-3.5 rounded-none border-0 transition-colors cursor-pointer focus:outline-none"
              >
                Discuss the project
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

export default SiteNav;
