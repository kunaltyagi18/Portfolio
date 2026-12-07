export const navigation = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Work', '#work'],
  ['Films', '#films'],
  ['Press', '#press'],
  ['Contact', '#contact'],
] as const;

export const contactEmail = 'vyas.vinayak89@gmail.com';
export const cinehub =
  'https://www.cinehubkorea.com/bbs/board.php?bo_table=bbs01&wr_id=3107';
export const storyTrailer = 'https://vimeo.com/537185635';
export const pressPost = 'https://www.instagram.com/p/C7BIzWRyeP6/?img_index=2';
export const pressIssue =
  'https://fliphtml5.com/tcvnt/ugjv/Bombay_FilmFame_May_Issue_Magazine/18/';
export const portfolio = 'https://vinayakvyas.com/';
export const filmBazaar =
  'https://filmbazaarindia.com/media/2559/viewing_room_catalogue.pdf#page=236';

export const spaces = [
  {
    title: 'Direction',
    image: 'film-direction',
    alt: 'A figure in profile lit by red and amber light',
    text: 'Short films, music videos and branded films, from STORY to Azar.',
    projects: [0, 2, 5],
  },
  {
    title: 'Creative direction',
    image: 'film-production',
    alt: 'A cinema camera on a tungsten-lit soundstage',
    text: 'Concepts and visual worlds for fashion films and campaigns.',
    projects: [1, 3],
  },
  {
    title: 'Editing & motion',
    image: 'film-post',
    alt: 'An editing suite with a glowing blue monitor',
    text: 'Editing and motion graphics for brand films and digital work.',
    projects: [4, 2],
  },
];

export const projects = [
  {
    title: 'STORY',
    type: 'Short film · Writer & director',
    image: 'still-story',
    alt: 'STORY film preview',
    text: 'An experimental short about a woman moving through a difficult relationship. Colour, water and fire mark shifts in her emotional world.',
    trailer: storyTrailer,
    href: cinehub,
    sourceLabel: 'Watch the full film on CineHub',
  },
  {
    title: 'Bharat',
    type: 'Fashion film · Creative direction',
    image: 'still-bharat',
    alt: 'Bharat fashion film preview',
    text: 'A fashion film for Vibha Amit, featured in Vinayak’s creative direction portfolio.',
    href: 'https://vimeo.com/761903206',
  },
  {
    title: 'Azar',
    type: 'Brand film · Director & editor',
    image: 'still-azar',
    alt: 'Azar brand film preview',
    text: 'A brand film for Azar, executive produced, directed and edited by Vinayak. The concept was developed with Pratik Narayanan Kutty.',
    href: 'https://vimeo.com/544966093',
  },
  {
    title: 'Edrio',
    type: 'Campaign · Creative direction',
    image: 'still-edrio',
    alt: 'Edrio campaign film preview',
    text: 'A campaign film from Edrio’s 2022 summer collection, featured in Vinayak’s creative direction portfolio.',
    href: 'https://vimeo.com/698112167',
  },
  {
    title: 'SSBeauty',
    type: 'Brand film · Editing & motion',
    image: 'still-beauty',
    alt: 'SSBeauty brand film preview',
    text: 'A brand film for SSBeauty, featured in Vinayak’s editing and motion graphics portfolio.',
    href: 'https://vimeo.com/909664139/e0cae41ab3',
  },
  {
    title: 'Conceptual Music Video',
    type: 'Music video · Direction',
    image: 'still-music',
    alt: 'Conceptual music video preview',
    text: 'An artist-led piece featured in Vinayak’s production and direction portfolio.',
    href: 'https://vimeo.com/573893629',
  },
];

export const services = [
  {
    title: 'Concept & visual development',
    label: 'Development',
    image: 'film-script',
    text: 'Clarify the core idea, then develop the treatment, visual references and story approach.',
  },
  {
    title: 'Creative direction',
    label: 'Campaign',
    image: 'film-set',
    text: 'Build a visual language for a campaign across film, photography and the formats it needs to live in.',
  },
  {
    title: 'Film direction',
    label: 'On set',
    image: 'film-direction',
    text: 'Guide performances, framing and the tone of each scene in collaboration with the crew.',
  },
  {
    title: 'Creative production',
    label: 'Production',
    image: 'film-production',
    text: 'Carry the creative intent through planning, production and post, keeping the team aligned on the brief.',
  },
  {
    title: 'Editing & motion graphics',
    label: 'Post',
    image: 'film-post',
    text: 'Shape rhythm and performance in the edit, with motion graphics that support the story.',
  },
];

export const process = [
  { title: 'Brief', text: 'Find the story at the heart of the project.' },
  {
    title: 'Treatment',
    text: 'Set the tone, references and visual direction.',
  },
  {
    title: 'Pre-production',
    text: 'Plan the shoot with the people bringing it to life.',
  },
  {
    title: 'Production',
    text: 'Make room on set for performance and discovery.',
  },
  {
    title: 'Edit & finish',
    text: 'Find the cut and bring picture, sound and motion together.',
  },
  { title: 'Delivery', text: 'Prepare the final versions for each screen.' },
];

export const screenings = [
  {
    title: 'STORY on CineHub',
    text: 'Watch the complete experimental short film.',
    date: '2017 short film',
    venue: 'CineHub · Online',
    image: 'still-story',
    href: cinehub,
  },
  {
    title: 'Film Bazaar Viewing Room',
    text: 'Official short-film catalogue entry for STORY.',
    date: '2019 edition',
    venue: 'Film Bazaar · Viewing Room',
    image: 'film-direction',
    href: filmBazaar,
  },
  {
    title: 'Edrio Summer Collection',
    text: 'Watch the film for Edrio’s summer campaign.',
    date: 'Summer 2022',
    venue: 'Vimeo · Campaign film',
    image: 'still-edrio',
    href: projects[3].href,
  },
];

export const credits = [
  {
    name: 'Vinayak Vyas',
    role: 'Writer, director & editor',
    image: 'portrait',
    alt: 'Portrait of Vinayak Vyas',
  },
  {
    name: 'Priyanka Sharma',
    role: 'Lead actor',
    image: 'still-story',
    alt: 'Still from STORY',
  },
  {
    name: 'Bittu Gill',
    role: 'Director of photography',
    image: 'film-production',
    alt: 'Cinema camera on a soundstage',
  },
  {
    name: 'Santosh Vyas',
    role: 'Producer',
    image: 'film-set',
    alt: 'Crew preparing a lit film set',
  },
];

export const publishedQuotes = [
  {
    quote: 'A Creative Maestro, Crafting Stories Across Medium!!',
    author: 'Bombay FilmFame',
    detail: 'May 2024 cover feature',
    image: 'film-set',
    href: pressPost,
  },
  {
    quote: 'The film shows the darkest to brightest shades of life.',
    author: 'Film Bazaar',
    detail: '2019 Viewing Room catalogue',
    image: 'still-story',
    href: filmBazaar,
  },
  {
    quote:
      'In every frame lies a story waiting to be told, a moment waiting to be immortalized.',
    author: 'Vinayak Vyas',
    detail: 'Bombay FilmFame interview',
    image: 'portrait',
    href: pressIssue,
  },
  {
    quote:
      'Vinayak began his journey in animation before transitioning to filmmaking in 2017.',
    author: 'Vinayak Vyas',
    detail: 'Official portfolio biography',
    image: 'portrait',
    href: portfolio,
  },
];

export const press = [
  {
    title: 'Vinayak Vyas in Bombay FilmFame',
    image: 'portrait',
    action: 'Read the interview',
    href: pressIssue,
  },
  {
    title: 'STORY in the Film Bazaar catalogue',
    image: 'film-direction',
    action: 'View catalogue entry',
    href: filmBazaar,
  },
  {
    title: 'STORY featured on CineHub',
    image: 'still-story',
    action: 'Explore the film',
    href: cinehub,
  },
];
