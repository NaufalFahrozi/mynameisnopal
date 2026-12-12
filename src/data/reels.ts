// The reels, in projection order. Nav numbering, keyboard shortcuts (1 to 8) and the
// cue sheet all read from here, so the order lives in exactly one place.
export interface Reel {
  href: string;
  label: string;
}

export const reels: Reel[] = [
  { href: '/films', label: 'Films' },
  { href: '/reading', label: 'Reading' },
  { href: '/commonplace', label: 'Commonplace' },
  { href: '/projects', label: 'Projects' },
  { href: '/notes', label: 'Notes' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/appendix', label: 'Appendix' },
];

export const reelNumber = (index: number) => String(index + 1).padStart(2, '0');
