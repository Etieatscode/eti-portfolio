import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Data ───────────────────────────────────────────────────────────────────────

const projects = [
  {
    id: 1,
    title: 'Promo Edit',
    type: 'Video Editing',
    year: '2024',
    description: 'Brand promo — pacing, transitions, and color grading',
    thumbnail: 'https://image.qwenlm.ai/generated-images/5b35d3d2-788b-477d-8305-d2aa696ebebe/_result.png',
    video: null, // PLACEHOLDER: add video URL
  },
  {
    id: 2,
    title: 'Social Content',
    type: 'Shorts',
    year: '2024',
    description: 'Short-form social media content for engagement',
    thumbnail: 'https://image.qwenlm.ai/generated-images/a70e5fbe-2d8a-489a-ba4f-8e61776b22e9/_result.png',
    video: null,
  },
  {
    id: 3,
    title: 'Logo Animation',
    type: 'Motion Graphics',
    year: '2024',
    description: 'Animated logo reveal with dynamic typography',
    thumbnail: 'https://image.qwenlm.ai/generated-images/65adf1c2-4219-4691-8182-ab1f45d358c3/_result.png',
    video: null,
  },
  {
    id: 4,
    title: 'Brand Story',
    type: 'Video Editing',
    year: '2024',
    description: 'Narrative-driven brand story with cinematic editing',
    thumbnail: 'https://image.qwenlm.ai/generated-images/3f428d8f-13e9-4585-924a-61eb04a42097/_result.png',
    video: null,
  },
  {
    id: 5,
    title: 'Explainer',
    type: 'Animation',
    year: '2023',
    description: 'Animated explainer with motion graphics and visual storytelling',
    thumbnail: 'https://image.qwenlm.ai/generated-images/1d54a32b-0c2f-40df-a8e9-dd958a7d6c22/_result.png',
    video: null,
  },
  {
    id: 6,
    title: 'Visual Identity',
    type: 'Branding',
    year: '2023',
    description: 'Visual identity motion package for brand launch',
    thumbnail: 'https://image.qwenlm.ai/generated-images/252ba794-54e5-4e51-a7ff-681725d30ae9/_result.png',
    video: null,
  },
];

// PLACEHOLDER: Replace with real email and Instagram when available
const contact = {
  email: 'eti@example.com', // PLACEHOLDER — need your real email
  instagram: 'https://instagram.com/', // PLACEHOLDER — need your real handle
  linkedin: 'https://www.linkedin.com/in/emmanuel-okundaye-b55173294/',
  cal: 'https://cal.com/eti-26wnyy',
};

// ─── Hooks ──────────────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ─── Components ─────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0C0C0C]/90 backdrop-blur-sm' : ''
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
        <a href="#" className="text-body font-medium tracking-wide text-[var(--color-text)]">
          ETi<span className="text-[var(--color-accent)]">.</span>
        </a>
        <div className="flex items-center gap-8">
          <a href="#work" className="text-label text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
            Work
          </a>
          <a href="#about" className="text-label text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
            About
          </a>
          <a href="#contact" className="text-label text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300">
            Contact
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-12">
      {/* Background placeholder for showreel */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C] via-[#0C0C0C]/60 to-[#0C0C0C] z-10" />
        {/* PLACEHOLDER: Replace with looping showreel video */}
        <div className="absolute inset-0 placeholder-shimmer opacity-30" />
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <span className="text-label text-[var(--color-text-muted)] opacity-50">
            [ Showreel video — replace with your reel ]
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-[1600px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-display-xl text-[var(--color-text)] mb-6">
            Motion<br />
            <span className="italic text-[var(--color-text-muted)]">graphics</span>
            <span className="text-[var(--color-accent)]">.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <p className="text-body-lg text-[var(--color-text-muted)] max-w-md">
            Video editor & motion designer based in Toronto. I turn raw footage into clean, engaging visuals that capture attention and elevate brands.
          </p>
          <div className="flex items-center gap-3">
            <hr className="hr-accent" />
            <span className="text-label text-[var(--color-text-muted)]">Available for work</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="scroll-indicator flex flex-col items-center gap-2">
          <div className="w-[1px] h-8 bg-[var(--color-text-muted)] opacity-40" />
        </div>
      </motion.div>
    </section>
  );
}

function WorkTile({ project, index, onClick }: { project: typeof projects[0]; index: number; onClick: () => void }) {
  const tileRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = tileRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={tileRef}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="video-tile relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <img
        src={project.thumbnail}
        alt={project.title}
        className="w-full h-full object-cover"
        loading="lazy"
      />

      {/* Overlay info */}
      <div className={`absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10 transition-opacity duration-400 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-end justify-between">
          <div>
            <h3 className="text-display-md text-[var(--color-text)] mb-1">{project.title}</h3>
            <p className="text-body text-[var(--color-text-muted)]">{project.description}</p>
          </div>
          <div className="text-right shrink-0 ml-4">
            <span className="text-label text-[var(--color-accent)]">{project.type}</span>
            <span className="text-label text-[var(--color-text-muted)] block mt-1">{project.year}</span>
          </div>
        </div>
      </div>

      {/* Play indicator */}
      <div className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full border border-[var(--color-text)]/30 flex items-center justify-center transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 1L8 5L2 9V1Z" fill="var(--color-text)" />
        </svg>
      </div>
    </motion.div>
  );
}

function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const { ref, visible } = useReveal();

  return (
    <section id="work" className="px-6 md:px-12 py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto">
        {/* Section header */}
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} mb-16 md:mb-24`}>
          <div className="flex items-center gap-4 mb-6">
            <hr className="hr-accent" />
            <span className="text-label text-[var(--color-text-muted)]">Selected Work</span>
          </div>
          <h2 className="text-display-lg text-[var(--color-text)]">
            Recent <span className="italic text-[var(--color-text-muted)]">projects</span>
          </h2>
        </div>

        {/* Grid - asymmetric editorial layout */}
        <div className="work-grid">
          {projects.map((project, i) => (
            <WorkTile
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* Note about placeholders */}
        <div className="mt-12 text-center">
          <p className="text-label text-[var(--color-text-muted)] opacity-50">
            [ Thumbnails are placeholders — send your real project frames and videos to replace ]
          </p>
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] modal-overlay bg-[#0C0C0C]/95 flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>

              {/* Video placeholder */}
              <div className="aspect-video bg-[var(--color-surface)] rounded-sm overflow-hidden mb-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border border-[var(--color-text-muted)]/30 flex items-center justify-center mx-auto mb-4">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M6 4L16 10L6 16V4Z" fill="var(--color-text-muted)" />
                    </svg>
                  </div>
                  <p className="text-label text-[var(--color-text-muted)]">
                    [ Video placeholder — add your project video ]
                  </p>
                </div>
              </div>

              {/* Project info */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h3 className="text-display-md text-[var(--color-text)] mb-2">{selectedProject.title}</h3>
                  <p className="text-body text-[var(--color-text-muted)]">{selectedProject.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-label text-[var(--color-accent)]">{selectedProject.type}</span>
                  <span className="text-label text-[var(--color-text-muted)] block mt-1">{selectedProject.year}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function AboutSection() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="max-w-[1600px] mx-auto">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24`}>
          {/* Left column - label */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-6">
              <hr className="hr-accent" />
              <span className="text-label text-[var(--color-text-muted)]">About</span>
            </div>
          </div>

          {/* Right column - content */}
          <div className="lg:col-span-8">
            <h2 className="text-display-lg text-[var(--color-text)] mb-8">
              I make things <span className="italic text-[var(--color-text-muted)]">move</span>.
            </h2>
            <div className="text-body-lg text-[var(--color-text-muted)] max-w-2xl space-y-6">
              <p>
                I'm Emmanuel — ETi for short. A video editor and motion graphics designer based in Toronto, Canada. I specialize in transforming raw footage into visually compelling stories with a strong command of pacing, transitions, and color.
              </p>
              <p>
                I craft professional edits for promotional videos, social media content, and short-form storytelling — always with precision, rhythm, and creativity. Currently open to collaborations and client projects.
              </p>
              <p>
                3+ years of freelance experience delivering high-quality video content for brands and creators.
              </p>
            </div>

            {/* Tools */}
            <div className="mt-12 flex flex-wrap gap-3">
              {['After Effects', 'Premiere Pro', 'Photoshop', 'Illustrator'].map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 border border-[var(--color-border)] rounded-full text-label text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors duration-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { ref, visible } = useReveal();

  return (
    <section id="contact" className="px-6 md:px-12 py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="max-w-[1600px] mx-auto">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            {/* Left */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-6">
                <hr className="hr-accent" />
                <span className="text-label text-[var(--color-text-muted)]">Contact</span>
              </div>
              <h2 className="text-display-lg text-[var(--color-text)] mb-8">
                Let's <span className="italic text-[var(--color-text-muted)]">work</span> together.
              </h2>
              <p className="text-body-lg text-[var(--color-text-muted)] max-w-lg mb-10">
                Have a project in mind? I'm currently available for remote freelance work. Send me a message or book a call.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-center gap-4 px-8 py-4 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-colors duration-300 rounded-sm"
                >
                  <span className="text-body font-medium text-[var(--color-text)]">
                    {contact.email}
                  </span>
                  <svg
                    className="w-4 h-4 text-[var(--color-text)] group-hover:translate-x-1 transition-transform duration-300"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a
                  href={contact.cal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 px-8 py-4 border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors duration-300 rounded-sm"
                >
                  <span className="text-body font-medium text-[var(--color-text)]">
                    Book a call
                  </span>
                  <svg
                    className="w-4 h-4 text-[var(--color-text-muted)] group-hover:translate-x-1 transition-transform duration-300"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right - social links */}
            <div className="lg:col-span-5 lg:pt-16">
              <div className="space-y-6">
                <div>
                  <span className="text-label text-[var(--color-text-muted)] block mb-2">LinkedIn</span>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-body-lg text-[var(--color-text)]"
                  >
                    Emmanuel Okundaye
                  </a>
                </div>
                <div>
                  <span className="text-label text-[var(--color-text-muted)] block mb-2">Instagram</span>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-body-lg text-[var(--color-text)]"
                  >
                    @eti
                    <span className="text-label text-[var(--color-text-muted)] ml-2">[need your handle]</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 md:px-12 py-8 border-t border-[var(--color-border)]">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-label text-[var(--color-text-muted)]">
          © {new Date().getFullYear()} ETi — Emmanuel Okundaye
        </span>
        <span className="text-label text-[var(--color-text-muted)] opacity-50">
          Toronto, Canada — Remote Worldwide
        </span>
      </div>
    </footer>
  );
}

// ─── App ────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="page-wrapper min-h-screen bg-[var(--color-base)]">
      <Nav />
      <Hero />
      <WorkSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      {/* Grain texture overlay for editorial feel */}
      <div className="grain-overlay" aria-hidden="true" />
    </div>
  );
}
