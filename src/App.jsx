import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

const SCHOOL_PHONE_DISPLAY = '0116 901 665';
const SCHOOL_PHONE_TEL = '+254116901665';
const SCHOOL_WHATSAPP_NUMBER = '254116901665';
const SCHOOL_EMAIL = 'brightsidejuniorschool@gmail.com';

function buildWhatsAppUrl(message) {
  if (!/^254\d{9}$/.test(SCHOOL_WHATSAPP_NUMBER)) return null;
  return `https://wa.me/${SCHOOL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function WhatsAppLink({ message, className = '', children, fallbackText = 'WhatsApp unavailable — call Brightside' }) {
  const href = buildWhatsAppUrl(message);
  if (!href) {
    return (
      <a className={className} href={`tel:${SCHOOL_PHONE_TEL}`}>
        {fallbackText}
      </a>
    );
  }
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/* ---------- Icons (inline SVG, inherit currentColor) ---------- */
const paths = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  access: <><circle cx="12" cy="4.5" r="1.8" /><path d="M12 8v5h4l2 5M12 13a4.5 4.5 0 1 0 4 6.5" /></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  book: <path d="M12 6.5C9.5 5 6.5 4.7 4 5.5v13c2.500-.8 5.500-.5 8 1 2.500-1.500 5.500-1.800 8-1v-13c-2.500-.8-5.500-.5-8 1ZM12 6.500v13" />,
  wave: <><path d="M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0" /><circle cx="15" cy="6" r="2" /><path d="m12 12 3-3 3 2" /></>,
  cap: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11.500V16c3.500 3 8.500 3 12 0v-4.500M22 9v6" /></>,
  teacher: <><circle cx="12" cy="8" r="3.500" /><path d="M5 20c.5-4 3.500-6 7-6s6.500 2 7 6" /></>,
  building: <><path d="M4 21V9l8-5 8 5v12M9 21v-6h6v6M8 11h.01M16 11h.01M12 11h.01" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20c.5-3.500 3-5 6-5s5.500 1.500 6 5" /><path d="M16 5.200a3 3 0 0 1 0 5.600M18 15c2 .6 3.200 2.200 3.500 5" /></>,
  heart: <path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20Z" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  send: <path d="M4 12 20 4l-4 16-4-6-8-2Zm8 2 8-10" />,
  chat: <path d="M4 5h16v11H9l-5 4V5Z" />,
  up: <path d="M12 19V5m-6 6 6-6 6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  prev: <path d="m15 5-7 7 7 7" />,
  next: <path d="m9 5 7 7-7 7" />,
  star: <path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8L12 3Z" />,
  shield: <><path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
};

function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* ---------- Scroll reveal ---------- */
function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function SectionHead({ eyebrow, title, children, align = 'center', light = false }) {
  return (
    <Reveal className={`section-head ${align} ${light ? 'light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}

/* ---------- Top bar + Navbar ---------- */
function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <span className="topbar-item"><Icon name="pin" size={15} /> Moi Drive, Umoja II, Nairobi</span>
        <span className="topbar-item hide-sm"><Icon name="clock" size={15} /> Mon – Fri, 7:00 AM – 5:00 PM</span>
        <a className="topbar-item" href={`tel:${SCHOOL_PHONE_TEL}`}><Icon name="phone" size={15} /> {SCHOOL_PHONE_DISPLAY}</a>
      </div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef(null);
  const links = [
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Life at Brightside', href: '#gallery' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Brightside Junior School – home">
          <img src="/logo-mark.png" alt="" className="brand-mark" width="44" height="34" />
          <span className="brand-text">
            <strong>Brightside</strong>
            <small>Junior School</small>
          </span>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`} id="primary-navigation" aria-label="Primary">
          {links.map((l) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)}>{l.name}</a>
          ))}
          <a href="#contact" className="btn btn-red nav-cta" onClick={() => setOpen(false)}>Enquire now</a>
        </nav>

        <button
          ref={buttonRef}
          className="nav-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const stats = [
    { value: '2014', label: 'Founded in Umoja' },
    { value: 'PP1–6', label: 'Pre-Primary to Grade 6' },
    { value: '15', label: 'Maximum class size' },
    { value: 'CBE', label: 'Accredited curriculum' },
  ];

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill"><span className="dot" /> Admissions open · PP1 to Grade 6</span>
          <h1>
            A bright, caring start to <em>every child’s</em> learning journey.
          </h1>
          <p className="lead">
            Brightside Junior School is a CBE-accredited primary school in Umoja II, Nairobi — where
            young learners grow in confidence, character and competence, from PP1 to Grade 6.
          </p>
          <div className="hero-actions">
            <a href="#admissions" className="btn btn-red btn-lg">How to enrol <Icon name="arrow" size={18} /></a>
            <a href={`tel:${SCHOOL_PHONE_TEL}`} className="btn btn-ghost btn-lg"><Icon name="phone" size={18} /> {SCHOOL_PHONE_DISPLAY}</a>
          </div>
          <p className="tagline">Learn · Grow · Achieve · Together</p>
        </div>

        <div className="hero-visual" aria-hidden="false">
          <div className="hero-photo hero-photo-main">
            <img src="/images/giraffe.jpg" alt="Brightside learners meeting a giraffe on an educational trip" fetchPriority="high" />
          </div>
          <div className="hero-photo hero-photo-a">
            <img src="/images/graduation.jpg" alt="Graduation day at Brightside" />
          </div>
          <div className="hero-photo hero-photo-b">
            <img src="/images/swimming.jpg" alt="Learners enjoying a swimming lesson" />
          </div>
          <div className="hero-note">
            <Icon name="shield" size={22} />
            <div>
              <strong>Safe &amp; nurturing</strong>
              <span>Supervised, learner-centred care</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  const features = [
    'Play-based early learning',
    '100% CBE curriculum',
    'Swimming lessons',
    'Cultural activities',
    'STEM exploration',
    'Creative arts',
  ];

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <Reveal className="about-media">
          <img src="/images/group-photo.jpg" alt="Brightside learners and teachers outside the school" loading="lazy" />
          <div className="about-badge">
            <strong>10+</strong>
            <span>years of<br />excellence</span>
          </div>
        </Reveal>

        <Reveal className="about-copy" delay={120}>
          <span className="eyebrow">Our story</span>
          <h2>Where learning meets joy</h2>
          <p>
            Established in <strong>2014</strong>, Brightside Junior School began with a simple vision: a safe,
            stimulating place where young children can thrive academically, socially and emotionally.
          </p>
          <p>
            As a CBE-accredited school, we nurture every learner’s talents, values and competencies. Our
            teachers use innovative, learner-centred methods so that your child is well prepared for the
            future — from PP1 all the way to Grade 6.
          </p>
          <ul className="checklist">
            {features.map((f) => (
              <li key={f}><Icon name="check" size={18} /> {f}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Programs ---------- */
function Programs() {
  const programs = [
    { level: 'PP1', title: 'Pre-Primary 1', age: 'Ages 3–4', desc: 'A gentle introduction to structured learning through sensory play, music and social interaction.', icon: 'heart' },
    { level: 'PP2', title: 'Pre-Primary 2', age: 'Ages 4–5', desc: 'Building foundational literacy, numeracy and social skills through guided play.', icon: 'users' },
    { level: 'G1–2', title: 'Lower Primary', age: 'Grades 1–2 · Ages 6–7', desc: 'Structured learning in core subjects, reading fluency and collaborative projects.', icon: 'book' },
    { level: 'G3–4', title: 'Middle Primary', age: 'Grades 3–4 · Ages 8–9', desc: 'Deepening comprehension and mathematical reasoning, with hands-on science exploration.', icon: 'star' },
    { level: 'G5–6', title: 'Upper Primary', age: 'Grades 5–6 · Ages 10–12', desc: 'Critical thinking, leadership development and comprehensive exam preparation.', icon: 'cap' },
    { level: 'ALL', title: 'Swimming & Sports', age: 'All grades', desc: 'Weekly swimming lessons and sports activities that build fitness, discipline and confidence.', icon: 'wave' },
  ];

  return (
    <section className="section section-tint" id="programs">
      <div className="container">
        <SectionHead eyebrow="What we offer" title="Programs for every stage">
          Age-appropriate learning designed to foster growth, creativity and a lifelong love of learning.
        </SectionHead>

        <div className="programs-grid">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 90} className="program-card">
              <div className="program-top">
                <span className="program-icon"><Icon name={p.icon} size={26} /></span>
                <span className="program-level">{p.level}</span>
              </div>
              <h3>{p.title}</h3>
              <span className="program-age">{p.age}</span>
              <p>{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery with lightbox ---------- */
const galleryItems = [
  { src: '/images/indoor-swimming.jpg', title: 'Swimming lessons', tag: 'Physical education', cls: 'wide' },
  { src: '/images/cooking.jpg', title: 'Cooking activities', tag: 'Life skills', cls: '' },
  { src: '/images/graduation.jpg', title: 'Graduation day', tag: 'Achievement', cls: '' },
  { src: '/images/gardening.jpg', title: 'School gardening', tag: 'Nature', cls: 'tall' },
  { src: '/images/cultural.jpg', title: 'Cultural celebration', tag: 'Culture', cls: '' },
  { src: '/images/water-ride.jpg', title: 'Educational excursions', tag: 'Discovery', cls: 'wide' },
  { src: '/images/recycling.jpg', title: 'Caring for our environment', tag: 'Sustainability', cls: '' },
  { src: '/images/discussion.jpg', title: 'Learning conversations', tag: 'Communication', cls: '' },
  { src: '/images/cleaning.jpg', title: 'Hygiene & responsibility', tag: 'Healthy habits', cls: '' },
];

function Gallery() {
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (d) => setActive((i) => (i === null ? i : (i + d + galleryItems.length) % galleryItems.length)),
    []
  );

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, step]);

  const item = active !== null ? galleryItems[active] : null;

  return (
    <section className="section" id="gallery">
      <div className="container">
        <SectionHead eyebrow="Life at Brightside" title="Learning that goes beyond the classroom">
          Glimpses of the activities, trips and celebrations that shape our learners.
        </SectionHead>

        <div className="gallery-grid">
          {galleryItems.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 70} className={`gallery-cell ${g.cls}`}>
              <button
                type="button"
                className="gallery-item"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setActive(i);
                }}
                aria-label={`View photo: ${g.title}`}
              >
                <img src={g.src} alt={g.title} loading="lazy" />
                <span className="gallery-caption">
                  <small>{g.tag}</small>
                  {g.title}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={close}>
          <button ref={closeRef} className="lb-btn lb-close" onClick={close} aria-label="Close photo">
            <Icon name="close" size={24} />
          </button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">
            <Icon name="prev" size={26} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.title} />
            <figcaption>
              <small>{item.tag}</small> {item.title}
              <span className="lb-count">{active + 1} / {galleryItems.length}</span>
            </figcaption>
          </figure>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">
            <Icon name="next" size={26} />
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------- Why us ---------- */
function WhyUs() {
  const items = [
    { icon: 'teacher', title: 'Dedicated teachers', desc: 'Certified educators passionate about primary education.' },
    { icon: 'building', title: 'Safe, modern facilities', desc: 'Secure classrooms, a swimming pool and quality learning resources.' },
    { icon: 'users', title: 'Small class sizes', desc: 'A maximum of 15 learners per class for personal attention.' },
    { icon: 'heart', title: 'Parent partnership', desc: 'Regular updates, meetings and family engagement events.' },
  ];

  return (
    <section className="section why">
      <div className="container">
        <SectionHead eyebrow="Why families choose us" title="The Brightside difference" light>
          We go the extra mile so that every child receives the best possible start.
        </SectionHead>
        <div className="why-grid">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 90} className="why-card">
              <span className="why-icon"><Icon name={it.icon} size={26} /></span>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Admissions ---------- */
function Admissions() {
  const steps = [
    { n: '01', title: 'Get in touch', desc: `Call ${SCHOOL_PHONE_DISPLAY}, message us on WhatsApp or send an enquiry using the form below.` },
    { n: '02', title: 'Visit the campus', desc: 'Tour our classrooms and meet our teachers. Visits are arranged at a time that suits you.' },
    { n: '03', title: 'Confirm placement', desc: 'We will guide you through the fee schedule and the intake details for your child’s class.' },
  ];

  return (
    <section className="section section-tint" id="admissions">
      <div className="container">
        <SectionHead eyebrow="Admissions" title="Enrolling is simple">
          Admissions are ongoing from PP1 to Grade 6. Here is how to secure your child’s place.
        </SectionHead>

        <ol className="steps">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 100} className="step">
              <span className="step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="cta-card">
          <div>
            <h3>Secure your child’s place today</h3>
            <p>Speak to our admissions team — we’re happy to answer every question.</p>
          </div>
          <div className="cta-actions">
            <a href={`tel:${SCHOOL_PHONE_TEL}`} className="btn btn-white"><Icon name="phone" size={18} /> {SCHOOL_PHONE_DISPLAY}</a>
            <WhatsAppLink className="btn btn-outline-light" message="Hello Brightside Junior School, I would like to enquire about admissions.">
              <Icon name="chat" size={18} /> WhatsApp us
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const guardianName = String(data.get('guardianName') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const classGrade = String(data.get('classGrade') || '').trim();
    const next = {};

    if (guardianName.length < 2) next.guardianName = 'Please enter the guardian’s name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) next.phone = 'Please enter a valid phone number.';
    if (!classGrade) next.classGrade = 'Please select a class or grade.';

    setErrors(next);
    if (Object.keys(next).length) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields before continuing.' });
      form.elements.namedItem(Object.keys(next)[0])?.focus();
      return;
    }
    setStatus({
      type: 'ready',
      message: `Your details are complete. This website cannot send enquiries yet — please call ${SCHOOL_PHONE_DISPLAY} or email ${SCHOOL_EMAIL} to submit them.`,
    });
  };

  const info = [
    { icon: 'pin', title: 'Location', lines: ['Moi Drive, Umoja II, Embakasi West, Nairobi', 'At Umoja Innercore, opposite First Love'] },
    { icon: 'phone', title: 'Phone', lines: [<a key="p" href={`tel:${SCHOOL_PHONE_TEL}`}>{SCHOOL_PHONE_DISPLAY}</a>] },
    { icon: 'mail', title: 'Email', lines: [<a key="m" href={`mailto:${SCHOOL_EMAIL}`}>{SCHOOL_EMAIL}</a>] },
    { icon: 'clock', title: 'School hours', lines: ['Monday – Friday: 7:00 AM – 5:00 PM', 'Closed weekends & public holidays'] },
    { icon: 'access', title: 'Accessibility', lines: ['Wheelchair-accessible parking'] },
  ];

  const field = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const err = (name) => errors[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>;

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead eyebrow="Get in touch" title="Visit us or send an enquiry">
          We’d love to hear from you. Reach out about admissions, campus tours or any question.
        </SectionHead>

        <div className="contact-grid">
          <Reveal className="contact-info">
            <ul>
              {info.map((c) => (
                <li key={c.title}>
                  <span className="ci-icon"><Icon name={c.icon} size={20} /></span>
                  <div>
                    <h3>{c.title}</h3>
                    {c.lines.map((l, i) => <p key={i}>{l}</p>)}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="contact-form" delay={120}>
            <h3>Send us a message</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guardianName">Guardian’s name *</label>
                  <input id="guardianName" name="guardianName" type="text" required placeholder="Your full name" autoComplete="name" {...field('guardianName')} />
                  {err('guardianName')}
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone number *</label>
                  <input id="phone" name="phone" type="tel" inputMode="tel" required placeholder="e.g. 0116 901 665" autoComplete="tel" {...field('phone')} />
                  {err('phone')}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email address *</label>
                  <input id="email" name="email" type="email" required placeholder="you@email.com" autoComplete="email" {...field('email')} />
                  {err('email')}
                </div>
                <div className="form-group">
                  <label htmlFor="classGrade">Class / grade *</label>
                  <select id="classGrade" name="classGrade" required defaultValue="" {...field('classGrade')}>
                    <option value="" disabled>Select a class</option>
                    {['PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'].map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                  {err('classGrade')}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message (optional)</label>
                <textarea id="message" name="message" maxLength={600} rows={4} placeholder="Tell us about your child or any questions…" />
              </div>
              {status.type !== 'idle' && (
                <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>
              )}
              <button type="submit" className="btn btn-red btn-lg btn-block">Check enquiry details</button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="brand brand-light" aria-label="Brightside Junior School – home">
            <span className="brand-logo-chip"><img src="/logo-mark.png" alt="" width="44" height="34" /></span>
            <span className="brand-text">
              <strong>Brightside</strong>
              <small>Junior School</small>
            </span>
          </a>
          <p>Nurturing young minds with creativity, curiosity and confidence since 2014. Every child deserves to discover their bright side.</p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="#about">About us</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#gallery">Life at Brightside</a></li>
            <li><a href="#admissions">Admissions</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Levels</h4>
          <ul>
            <li><a href="#programs">Pre-Primary (PP1–PP2)</a></li>
            <li><a href="#programs">Lower Primary (Grades 1–2)</a></li>
            <li><a href="#programs">Middle Primary (Grades 3–4)</a></li>
            <li><a href="#programs">Upper Primary (Grades 5–6)</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`tel:${SCHOOL_PHONE_TEL}`}>{SCHOOL_PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${SCHOOL_EMAIL}`}>{SCHOOL_EMAIL}</a></li>
            <li>
              <WhatsAppLink message="Hello Brightside Junior School, I would like to make an inquiry." fallbackText="WhatsApp unavailable — call us">
                Chat on WhatsApp
              </WhatsAppLink>
            </li>
            <li>Moi Drive, Umoja II, Nairobi</li>
            <li>Mon – Fri, 7:00 AM – 5:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Brightside Junior School. All rights reserved.</p>
        <p>Learn · Grow · Achieve · Together</p>
      </div>
    </footer>
  );
}

/* ---------- Bright chatbot ---------- */
function getBrightResponse(question) {
  const q = question.toLowerCase();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
    return 'Hello! I’m Bright, your Brightside Junior School assistant. I can help with admissions, programs, CBE learning, school hours, visits, fees, and contact details.';
  }
  if (/thank|thanks|appreciate/.test(q)) return 'You’re welcome! If you have another question, I’m here to help.';
  if (/admission|enrol|enroll|join|apply|application/.test(q)) {
    return 'Admissions are ongoing from PP1 to Grade 6. To begin enrollment, call 0116 901 665, email brightsidejuniorschool@gmail.com, or use the contact form. We can also arrange a campus visit.';
  }
  if (/fee|fees|tuition|cost|price|payment/.test(q)) {
    return 'Fees depend on the learner’s program and current intake. Please call 0116 901 665 or email brightsidejuniorschool@gmail.com for the latest fee schedule and payment details.';
  }
  if (/age|old|pp1|pp2|pre-primary|grade 1|grade 2|grade 3|grade 4|grade 5|grade 6/.test(q)) {
    return 'Brightside offers PP1 (ages 3–4), PP2 (ages 4–5), Grade 1–2 (ages 6–7), Grade 3–4 (ages 8–9), and Grade 5–6 (ages 10–12).';
  }
  if (/cbe|curriculum|competency|cbc/.test(q)) {
    return 'Brightside is a CBE-accredited institution. Our Competency-Based Education approach develops knowledge, skills, values, and character through learner-centered activities, projects, and real-life exploration.';
  }
  if (/program|subject|class|learning|teach/.test(q)) {
    return 'Our programs cover PP1 through Grade 6, with play-based learning, literacy, numeracy, STEM exploration, creative arts, cultural activities, and swimming and sports.';
  }
  if (/swim|sport|physical|fitness/.test(q)) {
    return 'Swimming and sports are part of our learning experience. Weekly swimming lessons and sports activities help learners build fitness, confidence, discipline, and teamwork.';
  }
  if (/visit|tour|campus|open day/.test(q)) {
    return 'You are welcome to visit our campus in Moi Drive, Umoja II, Embakasi West, Nairobi. Call 0116 901 665 to arrange a convenient tour.';
  }
  if (/location|where|address|directions|find you/.test(q)) {
    return 'We are located at Moi Drive, Umoja II, Embakasi West, Nairobi—at Umoja Innercore, opposite First Love.';
  }
  if (/hour|time|open|closed|weekend/.test(q)) {
    return 'School hours are Monday–Friday, 7:00 AM–5:00 PM. We are closed on weekends and public holidays.';
  }
  if (/phone|call|telephone|number/.test(q)) return 'You can call or WhatsApp us on 0116 901 665.';
  if (/email|mail/.test(q)) return 'Email us at brightsidejuniorschool@gmail.com. We usually respond during school hours.';
  if (/wheelchair|accessible|accessibility|disability/.test(q)) {
    return 'Our campus has wheelchair-accessible parking. Call us on 0116 901 665 if you have a specific accessibility question so we can prepare for your visit.';
  }
  if (/contact|speak|person|staff|help/.test(q)) {
    return 'For personal assistance, call 0116 901 665, email brightsidejuniorschool@gmail.com, or use the WhatsApp handoff below.';
  }
  return 'I’m not certain about that detail yet. For the most accurate answer, please call 0116 901 665 or use the WhatsApp handoff below. I can also help with admissions, CBE, programs, fees, visits, hours, and location.';
}

function BrightChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bright', text: 'Hi! I’m Bright, the Brightside assistant. How can I help you today?' },
  ]);
  const nextId = useRef(2);
  const endRef = useRef(null);

  const quick = [
    'What programs do you offer?',
    'How do I enroll my child?',
    'Where is the school located?',
    'What are your school hours?',
  ];

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, open]);

  const ask = (question) => {
    const text = question.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { id: nextId.current++, sender: 'user', text },
      { id: nextId.current++, sender: 'bright', text: getBrightResponse(text) },
    ]);
    setInput('');
  };

  return (
    <div className="bright-widget">
      {open && (
        <div className="bright-panel" role="dialog" aria-label="Chat with Bright">
          <div className="bright-head">
            <span className="bright-avatar">B</span>
            <div>
              <strong>Bright</strong>
              <span>Brightside assistant</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <Icon name="close" size={20} />
            </button>
          </div>

          <div className="bright-body" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`bright-msg ${m.sender}`}>{m.text}</div>
            ))}
            {messages.length === 1 && (
              <div className="bright-quick">
                {quick.map((q) => (
                  <button key={q} type="button" onClick={() => ask(q)}>{q}</button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="bright-form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question…" aria-label="Message Bright" />
            <button type="submit" aria-label="Send message"><Icon name="send" size={18} /></button>
          </form>

          <WhatsAppLink className="bright-handoff" message="Hello Brightside Junior School, I would like personal assistance." fallbackText={`WhatsApp unavailable — call ${SCHOOL_PHONE_DISPLAY}`}>
            Need personal help? Chat on WhatsApp
          </WhatsAppLink>
        </div>
      )}

      <button
        type="button"
        className="bright-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Chat with Bright'}
        aria-expanded={open}
      >
        <Icon name={open ? 'close' : 'chat'} size={24} />
        {!open && <span>Ask Bright</span>}
      </button>
    </div>
  );
}

/* ---------- Scroll to top ---------- */
function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className={`scroll-top ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      tabIndex={visible ? 0 : -1}
    >
      <Icon name="up" size={20} />
    </button>
  );
}

export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Gallery />
        <WhyUs />
        <Admissions />
        <Contact />
      </main>
      <Footer />
      <BrightChat />
      <ScrollTop />
    </>
  );
}
