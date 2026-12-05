import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  Layers,
  Menu,
  MessageCircle,
  Play,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';
import {
  SHOWREEL_BG_VIDEO,
  contact,
  faqs,
  partnerPillars,
  processSteps,
  projects,
  services,
  testimonials,
  tools,
  type Project,
  type ProjectCategory,
} from './data/portfolio';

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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ─── Nav ────────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-[#0C0C0C]/90 backdrop-blur-md border-b border-[var(--color-border)]/70'
          : ''
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <a
          href="#"
          className="text-lg font-medium tracking-wide text-[var(--color-text)] flex items-center gap-2"
        >
          <span>
            ETi<span className="text-[var(--color-accent)]">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-label text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href={contact.cal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-label text-[var(--color-text)] transition-colors duration-300"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 text-[var(--color-text)]"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[var(--color-border)] bg-[#0C0C0C]/95 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-label text-[var(--color-text-muted)] hover:text-[var(--color-text)] py-1"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={contact.cal}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-[var(--color-accent)] text-label text-[var(--color-text)] mt-1"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────────

function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end pt-28 pb-16 md:pb-24 px-6 md:px-12 overflow-hidden">
      {/* Live Showreel Ambient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          src={SHOWREEL_BG_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/85 via-[#0C0C0C]/55 to-[#0C0C0C] z-10" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#0C0C0C]/30 to-[#0C0C0C]/90 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-[1600px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-label text-[var(--color-text-muted)]">
            Emmanuel Okundaye · Motion Designer &amp; Video Editor
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-display-xl text-[var(--color-text)] mb-8">
            Motion
            <br />
            <span className="italic text-[var(--color-text-muted)]">graphics</span>
            <span className="text-[var(--color-accent)]">.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
        >
          <p className="text-body-lg text-[var(--color-text-muted)] max-w-xl">
            I transform raw footage and brand concepts into high-retention promos, motion graphics, and cinematic edits that help brands grow.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-colors duration-300 rounded-sm text-body font-medium text-[var(--color-text)]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>View Projects</span>
            </a>
            <a
              href={contact.cal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[var(--color-border)] bg-[#0C0C0C]/60 hover:border-[var(--color-accent)] transition-colors duration-300 rounded-sm text-body font-medium text-[var(--color-text)]"
            >
              <Calendar className="w-4 h-4 text-[var(--color-accent)]" />
              <span>Book a Call</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="scroll-indicator flex flex-col items-center gap-2">
          <div className="w-[1px] h-8 bg-[var(--color-text-muted)] opacity-40" />
        </div>
      </motion.div>
    </section>
  );
}

// ─── Proof Strip ────────────────────────────────────────────────────────────────

function ProofStrip() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]/50 px-6 md:px-12 py-6">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        {testimonials.slice(1).map((item) => (
          <div key={item.author} className="flex items-center justify-between gap-4 border-b md:border-b-0 md:border-r border-[var(--color-border)] pb-4 md:pb-0 md:pr-8 last:border-0">
            <p className="text-body text-[var(--color-text)] italic">“{item.quote}”</p>
            <span className="text-label text-[var(--color-text-muted)] shrink-0">
              — {item.author}
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-[var(--color-accent)]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-body text-[var(--color-text)]">5.0 Client Rating</span>
          </div>
          <span className="text-label text-[var(--color-text-muted)] shrink-0">
            3+ Yrs · Since 2023
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── Work Section ───────────────────────────────────────────────────────────────

function WorkTile({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const tileRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = () => {
    setHovered(true);
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }
  };

  return (
    <motion.div
      ref={tileRef}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="video-tile rounded-sm group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <video
        ref={videoRef}
        src={`${project.video}#t=0.5`}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      />

      {/* Top badge + Play */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <span className="px-3 py-1 rounded-full bg-[#0C0C0C]/75 border border-white/10 text-label text-[var(--color-text)] backdrop-blur-sm">
          {project.client}
        </span>
        <div
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 backdrop-blur-sm ${
            hovered
              ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-text)] scale-105'
              : 'border-white/25 bg-[#0C0C0C]/60 text-[var(--color-text)]'
          }`}
        >
          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
        </div>
      </div>

      {/* Overlay info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10 pointer-events-none">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-display-md text-[var(--color-text)] mb-1 truncate">
              {project.title}
            </h3>
            <p
              className={`text-body text-[var(--color-text-muted)] line-clamp-2 transition-opacity duration-300 ${
                hovered ? 'opacity-100' : 'opacity-80 md:opacity-0'
              }`}
            >
              {project.description}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-label text-[var(--color-accent)] block">{project.service}</span>
            <span className="text-label text-[var(--color-text-muted)] block mt-1">
              {project.year}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Motion Graphics',
  'Video Editing',
  'Short-Form',
];

function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const { ref, visible } = useReveal();

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const displayedProjects =
    activeFilter === 'All' && !showAll ? filteredProjects.slice(0, 6) : filteredProjects;

  const selectedIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const goPrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[prevIdx]);
  };

  const goNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, selectedIndex]);

  return (
    <section id="work" className="px-6 md:px-12 py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto">
        {/* Section header & filters */}
        <div
          ref={ref}
          className={`reveal ${visible ? 'visible' : ''} mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8`}
        >
          <div>
            <div className="flex items-center gap-4 mb-5">
              <hr className="hr-accent" />
              <span className="text-label text-[var(--color-text-muted)]">
                Showroom of Recent Edits
              </span>
            </div>
            <h2 className="text-display-lg text-[var(--color-text)]">
              Featured <span className="italic text-[var(--color-text-muted)]">projects</span>
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveFilter(category);
                    if (category !== 'All') setShowAll(true);
                  }}
                  className={`px-4 py-2 rounded-full text-label transition-colors duration-300 border cursor-pointer ${
                    isActive
                      ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-text)]'
                      : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div
          className={
            activeFilter === 'All' ? 'work-grid-editorial' : 'work-grid-filtered'
          }
        >
          {displayedProjects.map((project, i) => (
            <WorkTile
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* Show All / Collapse button */}
        {activeFilter === 'All' && projects.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="px-7 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-accent)] rounded-sm text-label text-[var(--color-text)] transition-colors duration-300 cursor-pointer"
            >
              {showAll ? 'Show Featured 6' : `Explore All ${projects.length} Projects`}
            </button>
          </div>
        )}
      </div>

      {/* Cinema Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] modal-overlay bg-[#0C0C0C]/95 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              key={selectedProject.id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl w-full max-h-[92vh] overflow-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-label text-[var(--color-text-muted)]">
                  {selectedIndex + 1} / {filteredProjects.length} · {selectedProject.client}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="w-9 h-9 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors cursor-pointer"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="w-9 h-9 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-text-muted)] transition-colors cursor-pointer"
                    aria-label="Next project"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="w-9 h-9 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors cursor-pointer ml-1"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Real Video Player */}
              <div className="aspect-video bg-black border border-[var(--color-border)] rounded-sm overflow-hidden mb-6">
                <video
                  key={selectedProject.video}
                  src={selectedProject.video}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              </div>

              {/* Project info */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-2">
                <div className="max-w-2xl">
                  <h3 className="text-display-md text-[var(--color-text)] mb-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-body text-[var(--color-text-muted)]">
                    {selectedProject.description}
                  </p>
                </div>
                <div className="md:text-right shrink-0 space-y-1">
                  <span className="text-label text-[var(--color-accent)] block">
                    {selectedProject.service}
                  </span>
                  <span className="text-label text-[var(--color-text-muted)] block">
                    Client: {selectedProject.client} · {selectedProject.year}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Services & Process ─────────────────────────────────────────────────────────

const serviceIcons = [Film, Layers, Sparkles, Zap];

function ServicesSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="services"
      className="px-6 md:px-12 py-24 md:py-32 border-t border-[var(--color-border)] bg-[var(--color-surface)]/30"
    >
      <div className="max-w-[1600px] mx-auto">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          {/* Services Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-20">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <hr className="hr-accent" />
                <span className="text-label text-[var(--color-text-muted)]">
                  Editing Services
                </span>
              </div>
              <h2 className="text-display-lg text-[var(--color-text)]">
                Crafted for <span className="italic text-[var(--color-text-muted)]">impact</span>
              </h2>
            </div>
            <p className="text-body-lg text-[var(--color-text-muted)] max-w-md">
              A focused suite of motion and editing services designed to elevate your brand and keep viewers watching.
            </p>
          </div>

          {/* 4 Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20 md:mb-28">
            {services.map((service, idx) => {
              const Icon = serviceIcons[idx % serviceIcons.length];
              return (
                <div
                  key={service.title}
                  className="p-7 rounded-sm bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)]/50 transition-colors duration-300 flex flex-col justify-between gap-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-label text-[var(--color-accent)]">{service.number}</span>
                    <Icon className="w-4 h-4 text-[var(--color-text-muted)]" />
                  </div>
                  <div>
                    <h3 className="text-display-md text-[var(--color-text)] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-body text-[var(--color-text-muted)]">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Process Is Everything */}
          <div className="border-t border-[var(--color-border)] pt-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <span className="text-label text-[var(--color-accent)] block mb-3">
                  How It Works
                </span>
                <h3 className="text-display-md text-[var(--color-text)]">
                  Process is <span className="italic text-[var(--color-text-muted)]">everything</span>
                </h3>
              </div>
              <p className="text-body text-[var(--color-text-muted)] max-w-sm">
                Alongside you at every step for a streamlined, predictable production workflow.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.step}
                  className="p-7 rounded-sm border border-[var(--color-border)] bg-[#0C0C0C]/60"
                >
                  <span className="text-label text-[var(--color-accent)] block mb-4">
                    Step {step.step}
                  </span>
                  <h4 className="text-xl font-medium text-[var(--color-text)] mb-2">
                    {step.title}
                  </h4>
                  <p className="text-body text-[var(--color-text-muted)]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── About & Testimonials ───────────────────────────────────────────────────────

function AboutSection() {
  const { ref, visible } = useReveal();
  const featuredReview = testimonials[0];

  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="max-w-[1600px] mx-auto">
        <div
          ref={ref}
          className={`reveal ${visible ? 'visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20`}
        >
          {/* Left column - label & featured review */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <hr className="hr-accent" />
                <span className="text-label text-[var(--color-text-muted)]">
                  About ETi
                </span>
              </div>
              <h2 className="text-display-lg text-[var(--color-text)]">
                I make things{' '}
                <span className="italic text-[var(--color-text-muted)]">move</span>.
              </h2>
            </div>

            {/* Featured Client Testimonial */}
            <div className="p-7 rounded-sm bg-[var(--color-surface)] border border-[var(--color-border)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-label text-[var(--color-accent)]">
                  {featuredReview.source}
                </span>
                <div className="flex items-center gap-0.5 text-[var(--color-accent)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-body text-[var(--color-text)] italic mb-5">
                “{featuredReview.quote}”
              </p>
              <span className="text-label text-[var(--color-text-muted)]">
                — {featuredReview.author}
              </span>
            </div>
          </div>

          {/* Right column - Bio, Tools & Partner Pillars */}
          <div className="lg:col-span-7">
            <div className="text-body-lg text-[var(--color-text-muted)] space-y-5 mb-10">
              <p>
                I’m <span className="text-[var(--color-text)]">Emmanuel Okundaye</span> —{' '}
                <span className="text-[var(--color-text)]">ETi</span> for short. A video editor and
                motion graphics designer with 3+ years of freelance experience crafting visuals for
                brands, startups, and creators worldwide.
              </p>
              <p>
                I specialize in transforming raw footage into compelling stories with a strong
                command of pacing, transitions, motion design, and color grading — across promos,
                explainers, social ads, and short-form content.
              </p>
            </div>

            {/* Tools */}
            <div className="mb-12">
              <span className="text-label text-[var(--color-text-muted)] block mb-4">
                Software &amp; Toolkit
              </span>
              <div className="flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 border border-[var(--color-border)] rounded-full text-label text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-text)] transition-colors duration-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Why Partner With Me */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-8 border-t border-[var(--color-border)]">
              {partnerPillars.map((pillar) => (
                <div key={pillar.title} className="space-y-1.5">
                  <h3 className="text-base font-medium text-[var(--color-text)]">
                    {pillar.title}
                  </h3>
                  <p className="text-body text-[var(--color-text-muted)]">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Section ────────────────────────────────────────────────────────────────

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, visible } = useReveal();

  return (
    <section
      id="faq"
      className="px-6 md:px-12 py-24 md:py-32 border-t border-[var(--color-border)] bg-[var(--color-surface)]/30"
    >
      <div className="max-w-[1600px] mx-auto">
        <div
          ref={ref}
          className={`reveal ${visible ? 'visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20`}
        >
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-5">
              <hr className="hr-accent" />
              <span className="text-label text-[var(--color-text-muted)]">FAQ</span>
            </div>
            <h2 className="text-display-lg text-[var(--color-text)] mb-4">
              Questions, <span className="italic text-[var(--color-text-muted)]">answers</span>
            </h2>
            <p className="text-body text-[var(--color-text-muted)]">
              Quick clarity on turnaround, tools, revisions, and how we get started.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[var(--color-text-muted)] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[var(--color-accent)]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-body text-[var(--color-text-muted)] pt-3 pr-8">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ────────────────────────────────────────────────────────────

function ContactSection() {
  const { ref, visible } = useReveal();
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('Less than $2,000');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyDiscord = () => {
    navigator.clipboard?.writeText(contact.discordHandle);
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappPrefilled = `${contact.whatsapp}?text=${encodeURIComponent(
    `Hi ETi! I'm ${name || 'interested in working together'}. Budget: ${budget}. ${message}`
  )}`;

  return (
    <section id="contact" className="px-6 md:px-12 py-24 md:py-32 border-t border-[var(--color-border)]">
      <div className="max-w-[1600px] mx-auto">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Left - CTAs & Socials */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-6">
                <hr className="hr-accent" />
                <span className="text-label text-[var(--color-text-muted)]">Contact</span>
              </div>
              <h2 className="text-display-lg text-[var(--color-text)] mb-6">
                Let’s <span className="italic text-[var(--color-text-muted)]">grow</span> together.
              </h2>
              <p className="text-body-lg text-[var(--color-text-muted)] max-w-lg mb-8">
                Have a project in mind? Book a discovery call directly or reach out via WhatsApp and socials.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href={contact.cal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-colors duration-300 rounded-sm text-body font-medium text-[var(--color-text)]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Call</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors duration-300 rounded-sm text-body font-medium text-[var(--color-text)]"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--color-accent)]" />
                  <span>WhatsApp Me</span>
                </a>
              </div>

              {/* Direct Social Links */}
              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-[var(--color-border)]">
                <div>
                  <span className="text-label text-[var(--color-text-muted)] block mb-1.5">
                    LinkedIn
                  </span>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-body text-[var(--color-text)]"
                  >
                    Emmanuel Okundaye
                  </a>
                </div>
                <div>
                  <span className="text-label text-[var(--color-text-muted)] block mb-1.5">
                    Instagram
                  </span>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-body text-[var(--color-text)]"
                  >
                    {contact.instagramHandle}
                  </a>
                </div>
                <div>
                  <span className="text-label text-[var(--color-text-muted)] block mb-1.5">
                    X / Twitter
                  </span>
                  <a
                    href={contact.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-body text-[var(--color-text)]"
                  >
                    {contact.twitterHandle}
                  </a>
                </div>
                <div>
                  <span className="text-label text-[var(--color-text-muted)] block mb-1.5">
                    Discord
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyDiscord}
                    className="inline-flex items-center gap-2 text-body text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                  >
                    <span>{contact.discordHandle}</span>
                    {copiedDiscord ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[var(--color-text-muted)]" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right - Project Brief Builder */}
            <div className="lg:col-span-6">
              <div className="p-7 md:p-9 rounded-sm bg-[var(--color-surface)] border border-[var(--color-border)]">
                <h3 className="text-display-md text-[var(--color-text)] mb-2">
                  Start a project brief
                </h3>
                <p className="text-body text-[var(--color-text-muted)] mb-7">
                  Fill in a few quick details and launch directly into WhatsApp or schedule a call.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-label text-[var(--color-text-muted)] block mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3 rounded-sm bg-[#0C0C0C] border border-[var(--color-border)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 focus:outline-none focus:border-[var(--color-accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="text-label text-[var(--color-text-muted)] block mb-2"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => {
                        setBudget(e.target.value);
                        setSubmitted(false);
                      }}
                      className="w-full px-4 py-3 rounded-sm bg-[#0C0C0C] border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:border-[var(--color-accent)]"
                    >
                      <option value="Less than $2,000">Less than $2,000</option>
                      <option value="$2,000 - $5,000">$2,000 - $5,000</option>
                      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                      <option value="$10,000 - $15,000">$10,000 - $15,000</option>
                      <option value="$15,000+">$15,000+</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-label text-[var(--color-text-muted)] block mb-2"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="Tell me about your video, style references, and target timeline..."
                      className="w-full px-4 py-3 rounded-sm bg-[#0C0C0C] border border-[var(--color-border)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 focus:outline-none focus:border-[var(--color-accent)] resize-none"
                    />
                  </div>

                  {submitted ? (
                    <div className="p-4 rounded-sm border border-[var(--color-accent)]/50 bg-[var(--color-accent)]/10 space-y-3">
                      <p className="text-body text-[var(--color-text)]">
                        Brief ready! Send it directly via WhatsApp or pick a time on Cal.com:
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href={whatsappPrefilled}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-label text-[var(--color-text)] transition-colors"
                        >
                          <span>Send on WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={contact.cal}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-[var(--color-border)] hover:border-[var(--color-accent)] text-label text-[var(--color-text)] transition-colors"
                        >
                          <span>Book a Call</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-sm bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-body font-medium text-[var(--color-text)] transition-colors duration-300 cursor-pointer"
                    >
                      Prepare Project Brief
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="px-6 md:px-12 py-8 border-t border-[var(--color-border)]">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-label text-[var(--color-text-muted)]">
          © {new Date().getFullYear()} ETi — {contact.name}
        </span>
        <span className="text-label text-[var(--color-text-muted)] opacity-60">
          Motion Graphics &amp; Video Editing · Remote Worldwide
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
      <ProofStrip />
      <WorkSection />
      <ServicesSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      {/* Grain texture overlay for editorial feel */}
      <div className="grain-overlay" aria-hidden="true" />
    </div>
  );
}
