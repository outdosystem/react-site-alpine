export type PageId = 'home' | 'about' | 'services' | 'contact';

export interface RouteState {
  page: PageId;
  serviceId: string | null;
  sectionHash: string | null;
}

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'AlpineEldSolutions | Drive • Track • Grow — Fleet & ELD Technology',
  about: 'About Us | AlpineEldSolutions — Built Around Your Journey',
  services: 'Services | AlpineEldSolutions — Complete Fleet & ELD Solutions',
  contact: 'Contact Us | AlpineEldSolutions — Request a Fleet Consultation',
};

export const PAGE_PATHS: Record<PageId, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  contact: '/contact',
};

export function parseRoute(pathname: string, search = '', hash = ''): RouteState {
  const cleanPath = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  let page: PageId = 'home';

  if (cleanPath === '/about' || cleanPath === '/about-us') {
    page = 'about';
  } else if (cleanPath === '/services') {
    page = 'services';
  } else if (cleanPath === '/contact' || cleanPath === '/contact-us') {
    page = 'contact';
  }

  const params = new URLSearchParams(search);
  const serviceId = params.get('service') || null;
  const sectionHash = hash ? hash.replace(/^#/, '') : null;

  return { page, serviceId, sectionHash };
}

export function buildRouteUrl(
  page: PageId,
  options?: { serviceId?: string | null; sectionHash?: string | null }
): string {
  const basePath = PAGE_PATHS[page];
  const params = new URLSearchParams();
  if (options?.serviceId) {
    params.set('service', options.serviceId);
  }
  const queryString = params.toString();
  const hashPart = options?.sectionHash ? `#${options.sectionHash}` : '';
  return `${basePath}${queryString ? `?${queryString}` : ''}${hashPart}`;
}
