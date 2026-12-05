export type ProjectCategory = 'Motion Graphics' | 'Video Editing' | 'Short-Form';

export interface Project {
  id: number;
  slug: string;
  title: string;
  client: string;
  service: string;
  category: ProjectCategory;
  year: string;
  description: string;
  video: string;
  featured?: boolean;
}

export const SHOWREEL_BG_VIDEO =
  'https://framerusercontent.com/assets/7UD0cQYVifWCo0HolmUKnCWLuO4.mp4';

export const projects: Project[] = [
  {
    id: 1,
    slug: 'amazon',
    title: 'Amazon',
    client: 'Amazon',
    service: 'Motion Graphics',
    category: 'Motion Graphics',
    year: '2025',
    description:
      'Motion graphics spot crafted for Amazon with kinetic typography, clean visual hierarchy, and high-retention pacing.',
    video: 'https://framerusercontent.com/assets/a1Ohy9ChfNy4pz9QFcwqIzD3AKg.mp4',
    featured: true,
  },
  {
    id: 2,
    slug: 'ring',
    title: 'Ring',
    client: 'Ring Specialist',
    service: 'Video Editing',
    category: 'Video Editing',
    year: '2025',
    description:
      'Story-driven product edit showcasing Ring smart home security with crisp pacing, clean cuts, and visual polish.',
    video: 'https://framerusercontent.com/assets/190qHuUIrnmC0G5IOXaWq0vfM.mp4',
    featured: true,
  },
  {
    id: 3,
    slug: 'emspeed-performance-edit',
    title: 'Emspeed Performance Edit',
    client: 'Emspeed',
    service: 'Motion Graphics',
    category: 'Motion Graphics',
    year: '2025',
    description:
      'A clean financial-focused edit presenting Emspeed’s value, insights, and credibility through sharp visuals, smooth transitions, and clear messaging.',
    video: 'https://framerusercontent.com/assets/uOLJiXRoxcVoIVy7eChFjsEGZE.mp4',
    featured: true,
  },
  {
    id: 4,
    slug: 'corvette-cinematic-edit',
    title: 'Corvette Cinematic Edit',
    client: 'Personal Project',
    service: 'Video Editing',
    category: 'Video Editing',
    year: '2024',
    description:
      'A sleek automotive edit highlighting the Corvette’s design, speed, and aesthetics using dynamic shots, clean transitions, and cinematic color grading.',
    video: 'https://framerusercontent.com/assets/0aOvcaE49VpkMT2C5UdhJx4.mp4',
    featured: true,
  },
  {
    id: 5,
    slug: 'linkedin-professional-edit',
    title: 'LinkedIn Professional Edit',
    client: 'Personal Branding Client',
    service: 'Motion Graphics',
    category: 'Motion Graphics',
    year: '2024',
    description:
      'A polished LinkedIn-style video crafted to enhance professional presence, improve engagement, and deliver a clean, corporate-focused storytelling experience.',
    video: 'https://framerusercontent.com/assets/TmXNdROpzw9BRIkj6D41d2gE5os.mp4',
    featured: true,
  },
  {
    id: 6,
    slug: 'motivational-money-video',
    title: 'Motivational Money Video',
    client: 'Financial Content Creator',
    service: 'Video Editing',
    category: 'Short-Form',
    year: '2024',
    description:
      'A high-energy motivational edit combining strong visuals and dynamic pacing to inspire viewers about money management, discipline, and financial growth.',
    video: 'https://framerusercontent.com/assets/HDGqzXQtQEZ2Kt95Sw0pmhS589E.mp4',
    featured: true,
  },
  {
    id: 7,
    slug: 'beabadoobee-aesthetic-edit',
    title: 'Beabadoobee Aesthetic Edit',
    client: 'Music Fan Project',
    service: 'Motion Graphics & Video Editing',
    category: 'Short-Form',
    year: '2024',
    description:
      'A dreamy, aesthetic edit featuring Beabadoobee, blending smooth transitions, color grading, and emotional pacing for an artistic visual experience.',
    video: 'https://framerusercontent.com/assets/eYPF36Q55fmtHMYV4SAuCaLcVs.mp4',
  },
  {
    id: 8,
    slug: 'stacy-creative-edit',
    title: 'Stacy Creative Edit',
    client: 'Personal Project',
    service: 'Motion Graphics & Video Editing',
    category: 'Short-Form',
    year: '2024',
    description:
      'A stylized edit showcasing Stacy with vibrant visuals, rhythmic cuts, and expressive mood-focused editing to highlight personality and atmosphere.',
    video: 'https://framerusercontent.com/assets/X29cgGOCeFsliTiZY0v4dSMpU.mp4',
  },
  {
    id: 9,
    slug: 'editing-tips',
    title: 'Editing Tips',
    client: 'Editing Adviser',
    service: 'Motion Graphics & Video Editing',
    category: 'Short-Form',
    year: '2024',
    description:
      'Fast-paced educational edit breaking down editing techniques with crisp callouts, motion overlays, and high-retention visual rhythm.',
    video: 'https://framerusercontent.com/assets/qKiM9tb9Sttsnw045bgm0KOVYmo.mp4',
  },
  {
    id: 10,
    slug: 'funnels-explained',
    title: 'Funnels Explained',
    client: 'Funnel',
    service: 'Motion Graphics & Video Editing',
    category: 'Motion Graphics',
    year: '2024',
    description:
      'Clear, motion-led explainer breaking down marketing funnels through structured visual diagrams, smooth transitions, and crisp pacing.',
    video: 'https://framerusercontent.com/assets/rxHEaPfSKGBX9f36f8czziwA.mp4',
  },
];

export const services = [
  {
    number: '01',
    title: 'Video Editing',
    description:
      'Transforming raw footage into a cohesive, engaging story with smooth transitions, pacing, and visual clarity.',
  },
  {
    number: '02',
    title: 'Motion Graphics',
    description:
      'Dynamic text, shapes, and visual elements that elevate your message with modern, professional animation techniques.',
  },
  {
    number: '03',
    title: 'Animations',
    description:
      'Bringing ideas to life through fluid, creative animated sequences designed to captivate and communicate clearly.',
  },
  {
    number: '04',
    title: 'Shorts & Reels',
    description:
      'Eye-catching, fast-paced short-form videos crafted to boost engagement and hold audience attention instantly.',
  },
];

export const processSteps = [
  {
    step: '01',
    title: "Let's Get In Touch",
    description:
      'Share your vision, goals, and project needs so we can align perfectly from the start.',
  },
  {
    step: '02',
    title: 'Kickstart Editing',
    description:
      'I transform your raw footage and concept into polished, engaging visuals tailored to your brand.',
  },
  {
    step: '03',
    title: 'Final Handover',
    description:
      'Receive your final, high-quality deliverables ready for publishing across every platform you choose.',
  },
];

export const partnerPillars = [
  {
    title: 'Creative Expert',
    description:
      'Bring your ideas to life with a motion designer skilled in visual storytelling, animation, and seamless execution.',
  },
  {
    title: 'Future-Proof Visuals',
    description:
      'Crafting scalable, modern animations that evolve with your brand and stay ahead of design trends.',
  },
  {
    title: 'Collaborative Process',
    description:
      'Your vision drives the project — I work closely with you to translate ideas into stunning, purposeful motion.',
  },
  {
    title: 'On-Point Delivery',
    description:
      'Track every stage of production with clear updates, structured timelines, and consistent progress.',
  },
];

export const testimonials = [
  {
    author: 'D. Alex',
    source: 'Review MDB · 5.0',
    quote:
      'Every frame he crafted told a story — not just animation, but emotion in motion. His attention to detail, creativity, and ability to translate vague ideas into cinematic visuals was beyond impressive. Deadlines were met early, communication was seamless, and the final result elevated our entire campaign.',
  },
  {
    author: 'David Ishaku',
    source: 'Client',
    quote: 'Working with him was a game changer!',
  },
  {
    author: 'Ril',
    source: 'Client',
    quote: 'We increased our conversions by 200%.',
  },
];

export const faqs = [
  {
    question: 'What services do you offer?',
    answer:
      'I specialize in motion graphics, animation, video editing, and visual storytelling — creating sleek, dynamic visuals that elevate your brand and captivate your audience.',
  },
  {
    question: 'How do I start working with you?',
    answer:
      'Simply reach out through the inquiry form, WhatsApp, or book a call on Cal.com. We will discuss your goals, style preferences, and timeline before moving forward with a clear project plan.',
  },
  {
    question: 'What design tools do you use?',
    answer:
      'I work with industry-standard tools including After Effects, Premiere Pro, Cinema 4D, DaVinci Resolve, Photoshop, and Illustrator — ensuring professional-grade motion and seamless post-production.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'Project duration depends on complexity and scope, but most motion pieces take between 1–3 weeks from concept to final delivery, while short-form edits turn around even faster.',
  },
  {
    question: 'Do you provide revisions?',
    answer:
      'Absolutely. Each project includes structured feedback rounds to make sure the final result aligns perfectly with your vision.',
  },
  {
    question: 'What is your pricing structure?',
    answer:
      'Pricing varies based on project type and complexity. Once I understand your goals, I will provide a transparent quote tailored to your needs and budget.',
  },
];

export const tools = [
  'After Effects',
  'Premiere Pro',
  'Cinema 4D',
  'DaVinci Resolve',
  'Photoshop',
  'Illustrator',
];

export const contact = {
  name: 'Emmanuel Okundaye',
  alias: 'ETi',
  cal: 'https://cal.com/eti-26wnyy',
  whatsapp: 'https://wa.me/+2348060134776',
  whatsappDisplay: '+234 806 013 4776',
  linkedin: 'https://www.linkedin.com/in/emmanuel-okundaye-b55173294/',
  instagram: 'https://www.instagram.com/eti.7000',
  instagramHandle: '@eti.7000',
  twitter: 'https://x.com/agony700',
  twitterHandle: '@agony700',
  discordHandle: 'eti_700',
};
