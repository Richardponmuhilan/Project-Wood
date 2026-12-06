export interface NavLinkItem {
  label: string;
  to: string;
}

export const mainNavigation: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export const consultationLink: NavLinkItem = {
  label: 'Book a Consultation',
  to: '/contact',
};
