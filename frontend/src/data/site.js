// Facts used on more than one page.

export const EMAIL = 'mburns7211@gmail.com';
export const GITHUB = 'https://github.com/mburns7211';
export const LINKEDIN = 'https://www.linkedin.com/in/matthew-burns-255572108/';
export const PHOTO_API = 'https://0mm3sz7j87.execute-api.us-east-1.amazonaws.com/Prod/get-s3-photos';

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/photography', label: 'Photography' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
];

export const figures = [
  { value: '7+', label: 'years building software' },
  { value: '15 PB', label: 'moved to the cloud' },
  { value: '~100', label: 'pipelines in production' },
  { value: '50%+', label: 'of the firm uses my AI platform' },
];

// Preview picture for links shared on LinkedIn, Slack, iMessage and so on.
export const SHARE_IMAGE = {
  src: '/photos/web/641Burns008669-R1-026-11A.jpg',
  alt: 'Sailboats and small boats anchored on calm blue water',
};

// `cta` labels the link; it defaults to GitHub.
export const projects = [
  {
    title: 'Strategy Lab',
    description: 'A beginner-first app for learning how investing strategies work: plain-English rules, honest backtests and a fair leaderboard.',
    link: '/projects/strategy-lab',
    cta: 'Read more',
  },
  {
    title: 'Algorithmic Trading',
    description: "Working through O'Reilly's Python for Algorithmic Trading.",
    link: 'https://github.com/mburns7211/pyalgo',
  },
  {
    title: 'Personal Site',
    description: 'The source for this site, including its AWS infrastructure.',
    link: '/projects/personal-site',
    cta: 'Read more',
  },
  {
    title: 'Watermark Python Library',
    description: 'A small Python package for adding watermarks to images, published on PyPI as multiwatermark.',
    link: '/projects/multiwatermark',
    cta: 'Read more',
  },
];

// Landscape shots without people, used on the home page.
export const featuredPhotos = [
  { src: '/photos/web/641Burns008669-R1-026-11A.jpg', caption: 'Boats at anchor.', alt: 'Sailboats and small boats anchored on calm blue water' },
  { src: '/photos/web/641Burns008666-R1-028-12A.jpg', caption: 'Blue door.', alt: 'A black and white cat in front of a blue door in a whitewashed wall' },
  { src: '/photos/web/641Burns008668-R1-031-14.jpg', caption: 'Cliffside village.', alt: 'White houses on a cliffside above the sea' },
];
