export const navigation = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Work', '#work'],
  ['Films', '#films'],
  ['Contact', '#contact'],
] as const;

export const contactEmail = 'vyas.vinayak89@gmail.com';
export const contactWhatsApp = 'https://wa.me/919876219735';
export const cinehub =
  'https://www.cinehubkorea.com/bbs/board.php?bo_table=bbs01&wr_id=3107';
export const storyTrailer = 'https://vimeo.com/537185635';
export const pressIssue =
  'https://fliphtml5.com/tcvnt/ugjv/Bombay_FilmFame_May_Issue_Magazine/18/';
export const portfolio = 'https://vinayakvyas.com/';
export const filmBazaar =
  'https://filmbazaarindia.com/media/2559/viewing_room_catalogue.pdf#page=236';
const edrioFilm = 'https://vimeo.com/698112167';

export const spaces = [
  {
    title: 'Direction',
    image: 'film-direction',
    alt: 'A figure in profile lit by red and amber light',
    text: 'Short films, music videos and branded films, from STORY to Azar.',
    projects: [0, 2, 5, 6],
  },
  {
    title: 'Creative direction',
    image: 'film-production',
    alt: 'A cinema camera on a tungsten-lit soundstage',
    text: 'Concepts and visual worlds for fashion films and campaigns.',
    projects: [1, 3, 17],
  },
  {
    title: 'Editing & motion',
    image: 'film-post',
    alt: 'An editing suite with a glowing blue monitor',
    text: 'Editing and motion graphics for brand films and digital work.',
    projects: [4, 2, 16],
  },
];

type ProjectCollection = 'Social & design' | 'Assistant direction' | 'AI projects';

export type Project = {
  slug: string;
  title: string;
  type: string;
  image: string;
  alt: string;
  text: string;
  href?: string;
  trailer?: string;
  video?: { source: string; orientation: 'portrait' | 'landscape' };
  sourceLabel?: string;
  collection?: ProjectCollection;
  gallery?: readonly { image: string; alt: string }[];
  reels?: readonly { title: string; source: string; poster: string }[];
};

const bharatFilm = {
  slug: 'bharat',
  title: 'Bharat',
  type: 'Fashion film · Creative direction',
  image: 'still-bharat',
  alt: 'Bharat fashion film preview',
  text: 'A fashion film for Vibha Amit, featured in Vinayak’s creative direction portfolio.',
  href: 'https://vimeo.com/761903206',
} satisfies Project;

export const projects: Project[] = [
  {
    slug: 'story',
    title: 'STORY',
    type: 'Short film · Writer & director',
    image: 'still-story',
    alt: 'STORY film preview',
    text: 'An experimental short about a woman moving through a difficult relationship. Colour, water and fire mark shifts in her emotional world.',
    trailer: storyTrailer,
    href: cinehub,
    sourceLabel: 'Watch the full film on CineHub',
  },
  bharatFilm,
  {
    slug: 'azar',
    title: 'Azar',
    type: 'Brand film · Director & editor',
    image: 'still-azar',
    alt: 'Azar brand film preview',
    text: 'A brand film for Azar, executive produced, directed and edited by Vinayak. The concept was developed with Pratik Narayanan Kutty.',
    href: 'https://vimeo.com/544966093',
  },
  {
    slug: 'edrio',
    title: 'Edrio',
    type: 'Campaign · Creative direction',
    image: 'still-edrio',
    alt: 'Edrio campaign film preview',
    text: 'A campaign film from Edrio’s 2022 summer collection, featured in Vinayak’s creative direction portfolio.',
    href: edrioFilm,
    gallery: [
      { image: 'archive-edrio-womenswear', alt: 'Split-screen styling from the Edrio 2022 womenswear film' },
      { image: 'archive-edrio-summer', alt: 'A model in an orange jacket from the Edrio summer collection film' },
    ],
  },
  {
    slug: 'ssbeauty',
    title: 'SSBeauty',
    type: 'Brand film · Editing & motion',
    image: 'still-beauty',
    alt: 'SSBeauty brand film preview',
    text: 'A brand film for SSBeauty, featured in Vinayak’s editing and motion graphics portfolio.',
    href: 'https://vimeo.com/909664139/e0cae41ab3',
  },
  {
    slug: 'conceptual-music-video',
    title: 'Conceptual Music Video',
    type: 'Music video · Direction',
    image: 'still-music',
    alt: 'Conceptual music video preview',
    text: 'An artist-led piece featured in Vinayak’s production and direction portfolio.',
    href: 'https://vimeo.com/573893629',
  },
  {
    slug: 'be-your-true-self',
    title: 'Be Your True Self',
    type: 'Campaign film · Direction and creative direction',
    image: 'archive-true-self',
    alt: 'A performer lit in blue at night in Be Your True Self',
    text: 'Selected frames from Be Your True Self in the direction and creative direction portfolio.',
    gallery: [
      { image: 'archive-true-self-street', alt: 'A performer in front of a red façade in Be Your True Self' },
    ],
  },
  {
    slug: 'arcelia-beauty-creatives',
    title: 'Arcelia Beauty Creatives',
    type: 'Static creative · Beauty',
    image: 'archive-arcelia-glam',
    alt: 'Arcelia Glam summer beauty creative',
    text: 'A selection of beauty graphics for Arcelia, including summer makeup, blush, lip and eye looks.',
    collection: 'Social & design',
    gallery: [
      { image: 'archive-arcelia-lips', alt: 'Arcelia lip looks creative' },
      { image: 'archive-arcelia-blush', alt: 'Arcelia watercolour blush graphic' },
      { image: 'archive-arcelia-eyes', alt: 'Arcelia smudged eyeliner creative' },
      { image: 'archive-arcelia-base', alt: 'Arcelia Ace Your Base makeup graphic' },
    ],
  },
  {
    slug: 'ssbeauty-shoppers-stop',
    title: 'SSBeauty & Shoppers Stop',
    type: 'Static creative · Retail beauty',
    image: 'archive-ssbeauty-gifts',
    alt: 'SSBeauty Gifts of Love campaign artwork',
    text: 'Retail visuals include SSBeauty’s Gifts of Love promotion and Shoppers Stop in-store imagery for Clinique, M·A·C, Armani and Benefit.',
    collection: 'Social & design',
    gallery: [
      { image: 'archive-ssbeauty-clinique', alt: 'Clinique retail display graphic for Shoppers Stop' },
      { image: 'archive-ssbeauty-mac', alt: 'M·A·C retail display graphic for Shoppers Stop' },
      { image: 'archive-ssbeauty-armani', alt: 'Armani retail display graphic for Shoppers Stop' },
      { image: 'archive-ssbeauty-benefit', alt: 'Benefit retail display graphic for Shoppers Stop' },
    ],
  },
  {
    slug: 'selfie-mirror',
    title: 'Selfie Mirror',
    type: 'Interactive screen artwork · March 2025',
    image: 'archive-selfie-holi',
    alt: 'A Holi-themed Selfie Mirror screen with a colourful background',
    text: 'Holi and Women’s Day artwork for the March 2025 Selfie Mirror project. The examples include designed frames and previews with a participant on screen.',
    collection: 'Social & design',
    gallery: [
      { image: 'archive-selfie-holi-orange', alt: 'Orange Holi Selfie Mirror design with an illustrated frame' },
      { image: 'archive-selfie-womens-day', alt: 'Pink Women’s Day Selfie Mirror preview with a participant' },
      { image: 'archive-selfie-womens-day-template', alt: 'Women’s Day Selfie Mirror artwork without the camera image' },
    ],
  },
  {
    slug: 'arcelia-ssbeauty-social-videos',
    title: 'Arcelia & SSBeauty Social Videos',
    type: 'Content creation · Social video',
    image: 'archive-social-clinique',
    alt: 'A Clinique skincare consultation featured in an SSBeauty video',
    text: 'Short social videos feature Arcelia Youth Rescue, Arcelia’s unisex deodorant and a Clinique skincare consultation at SSBeauty.',
    collection: 'Social & design',
    gallery: [
      { image: 'archive-social-youth-rescue', alt: 'Arcelia Youth Rescue product shown in a skincare reel' },
      { image: 'archive-social-deodorant', alt: 'Arcelia Red Rebel deodorant shown in a short social video' },
    ],
  },
  {
    slug: 'baali-oil',
    title: 'Baali Oil',
    type: 'TV commercial · Assistant direction',
    image: 'archive-baali-oil',
    alt: 'Nusrat Faria in the Baali Oil commercial',
    text: 'A Baali Oil TV commercial featuring Nusrat Faria, from Vinayak’s assistant direction portfolio.',
    collection: 'Assistant direction',
  },
  {
    slug: 'everlove-turmeric-cream',
    title: 'Everlove Turmeric Cream',
    type: 'TV commercial · Assistant direction',
    image: 'archive-everlove',
    alt: 'Nusrat Faria in the Everlove Turmeric Cream commercial',
    text: 'An Everlove Turmeric Cream TV commercial featuring Nusrat Faria, from Vinayak’s assistant direction portfolio.',
    collection: 'Assistant direction',
  },
  {
    slug: 'mdh-commercials',
    title: 'MDH Commercials',
    type: 'TV commercials · Assistant direction',
    image: 'archive-mdh-paneer',
    alt: 'A scene from the MDH Shahi Paneer commercial',
    text: 'Two MDH television commercials from the assistant direction portfolio, covering Shahi Paneer and Haldi, Dhaniya and Mirchi.',
    collection: 'Assistant direction',
    gallery: [
      { image: 'archive-mdh-spices', alt: 'MDH spice products in the Haldi, Dhaniya and Mirchi commercial' },
    ],
  },
  {
    slug: 'ai-beauty-content',
    title: 'AI Beauty Content',
    type: 'AI-generated · Social video and static ads',
    image: 'archive-ai-gold',
    alt: 'A gold makeup look from the AI-generated beauty portfolio',
    text: 'Four AI-generated reels explore beauty, fashion and cinematic storytelling. Selected stills include work for Laneige, Clinique, YSL and Arcelia.',
    collection: 'AI projects',
    reels: [
      { title: 'Butterfly Runway', source: '/media/ai-beauty-reels/butterfly-runway.mp4', poster: 'ai-beauty-reels/butterfly-runway' },
      { title: 'After Dark', source: '/media/ai-beauty-reels/after-dark.mp4', poster: 'ai-beauty-reels/after-dark' },
      { title: 'Shopping Spree', source: '/media/ai-beauty-reels/shopping-spree.mp4', poster: 'ai-beauty-reels/shopping-spree' },
      { title: 'Pastel Café', source: '/media/ai-beauty-reels/pastel-cafe.mp4', poster: 'ai-beauty-reels/pastel-cafe' },
    ],
    gallery: [
      { image: 'archive-ai-laneige', alt: 'Laneige product in an AI-generated outdoor scene' },
      { image: 'archive-ai-clinique', alt: 'A Clinique product frame from an AI-generated social video' },
      { image: 'archive-ai-ysl', alt: 'A YSL fragrance bottle set against an AI-generated landscape' },
      { image: 'archive-ai-arcelia', alt: 'Arcelia fragrance among lavender and citrus in an AI-generated image' },
    ],
  },
  {
    slug: 'ai-for-bangla',
    title: 'AI for Bangla',
    type: 'AI-generated · Informational video',
    image: 'archive-ai-bangla',
    alt: 'A presenter in the Bengali-language AI informational video',
    text: 'A Bengali-language explainer from Vinayak’s AI-generated content portfolio.',
    collection: 'AI projects',
  },
  {
    slug: 'max-factor-priyanka-chopra',
    title: 'Max Factor × Priyanka Chopra Jonas',
    type: 'Brand reel · Editing',
    image: 'max-factor-priyanka-chopra',
    alt: 'Priyanka Chopra Jonas holding an SSBeauty microphone on the Max Factor set',
    text: 'A beauty reel edited by Vinayak Vyas, featuring Priyanka Chopra Jonas presenting her Max Factor collection for SSBeauty and Shoppers Stop.',
    video: { source: '/media/max-factor-priyanka-chopra.mp4', orientation: 'portrait' },
  },
  {
    slug: 'azar-jannat-zubair',
    title: 'Azar × Jannat Zubair',
    type: 'Influencer campaign · Creative direction',
    image: 'azar-jannat-zubair',
    alt: 'Jannat Zubair smiling in the Azar campaign',
    text: 'An influencer video for Azar featuring Jannat Zubair, with creative direction by Vinayak Vyas.',
    video: { source: '/media/azar-jannat-zubair.mp4', orientation: 'landscape' },
  },
];

const archiveCollectionTitles = [
  { id: 'social-design', title: 'Social & design' },
  { id: 'assistant-direction', title: 'Assistant direction' },
  { id: 'ai-projects', title: 'AI projects' },
] as const satisfies readonly { id: string; title: ProjectCollection }[];

export const workCollections = [
  { id: 'films-campaigns', title: 'Films & campaigns', projects: projects.filter((project) => !project.collection) },
  ...archiveCollectionTitles.map(({ id, title }) => ({
    id,
    title,
    projects: projects.filter((project) => project.collection === title),
  })),
];

const homepageProjectSlugs = new Set(['selfie-mirror', 'baali-oil', 'ai-beauty-content']);
export const homepageProjects = projects.filter((project) => homepageProjectSlugs.has(project.slug));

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
    href: edrioFilm,
  },
  {
    title: bharatFilm.title,
    text: 'Watch the fashion film for Vibha Amit.',
    venue: 'Vimeo · Fashion film',
    image: bharatFilm.image,
    href: bharatFilm.href,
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
