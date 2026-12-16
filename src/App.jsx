import { useState, useEffect, useRef } from 'react';
import './App.css';

const SCHOOL_PHONE_DISPLAY = '0116 901 665';
const SCHOOL_PHONE_TEL = '+254116901665';
const SCHOOL_WHATSAPP_NUMBER = '254116901665';
const SCHOOL_EMAIL = 'brightsidejuniorschool@gmail.com';

function buildWhatsAppUrl(message) {
  if (!/^254\d{9}$/.test(SCHOOL_WHATSAPP_NUMBER)) return null;
  return `https://wa.me/${SCHOOL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function WhatsAppLink({ message, className = '', children, fallbackText = 'WhatsApp unavailable — call Brightside', onClick }) {
  const href = buildWhatsAppUrl(message);
  const clickedRef = useRef(false);

  const handleClick = (event) => {
    if (clickedRef.current) {
      event.preventDefault();
      return;
    }

    clickedRef.current = true;
    window.setTimeout(() => {
      clickedRef.current = false;
    }, 1000);
    onClick?.();
  };

  if (!href) {
    return (
      <a className={className} href={`tel:${SCHOOL_PHONE_TEL}`} aria-label="WhatsApp unavailable. Call Brightside Junior School">
        {fallbackText}
      </a>
    );
  }

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open WhatsApp with a prefilled inquiry"
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

// ===== SCROLL ANIMATION HOOK =====
function useScrollAnimation() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function AnimatedSection({ children, className = '', delay = 0 }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`scroll-animate ${isVisible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ===== NAVBAR =====
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const firstLinkRef = useRef(null);
  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) firstLinkRef.current?.focus();
  }, [open]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          <img src="/logo.png" alt="Brightside Junior School" className="nav-logo-img" />
        </a>
        <ul id="primary-navigation" className={`nav-links ${open ? 'active' : ''}`}>
          {links.map((l, index) => (
            <li key={l.name}>
              <a
                ref={index === 0 ? firstLinkRef : undefined}
                href={l.href}
                onClick={() => setOpen(false)}
              >
                {l.name}
              </a>
            </li>
          ))}
          <li><a href="#admissions" className="enroll" onClick={() => setOpen(false)}>Enroll Now</a></li>
        </ul>
        <button
          ref={menuButtonRef}
          className="hamburger"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
      {open && (
        <button
          type="button"
          className="nav-backdrop"
          onClick={() => setOpen(false)}
          aria-label="Close navigation menu"
        />
      )}
    </nav>
  );
}

// ===== ANIMATED BACKGROUND SLIDESHOW =====
function BackgroundSlideshow() {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      src: '/images/assembly.jpg',
      eyebrow: 'Confidence in Every Voice',
      title: 'School Assemblies',
      description: 'Learners build confidence, leadership, and a strong sense of community.',
      tags: ['Public Speaking', 'Leadership', 'Team Spirit'],
    },
    {
      src: '/images/indoor swimming.jpg',
      eyebrow: 'Learning Beyond the Classroom',
      title: 'Swimming & Water Safety',
      description: 'Age-guided lessons help every child develop fitness, safety awareness, and confidence.',
      tags: ['Qualified Supervision', 'Fitness', 'Water Safety'],
    },
    {
      src: '/images/recycling.jpg',
      eyebrow: 'Caring for Our World',
      title: 'Environmental Stewardship',
      description: 'Hands-on projects nurture responsibility and practical care for the environment.',
      tags: ['Recycling', 'Climate Care', 'Life Skills'],
    },
    {
      src: '/images/water ride.jpg',
      eyebrow: 'Memorable Learning Adventures',
      title: 'Educational Excursions',
      description: 'Safe, carefully planned trips turn curiosity and exploration into lasting lessons.',
      tags: ['Discovery', 'Social Learning', 'Fun & Safety'],
    },
    {
      src: '/images/cleaning.jpg',
      eyebrow: 'Healthy Habits for Life',
      title: 'Hygiene & Responsibility',
      description: 'Daily routines teach learners to care for themselves, their peers, and their campus.',
      tags: ['Clean Habits', 'Self Care', 'Shared Responsibility'],
    },
    {
      src: '/images/swimming.jpg',
      eyebrow: 'Active Bodies, Confident Learners',
      title: 'Outdoor Swimming',
      description: 'Supervised swimming activities build strength, coordination, and confidence.',
      tags: ['Swimming', 'Fitness', 'Confidence'],
    },
    {
      src: '/images/graduation.jpg',
      eyebrow: 'Celebrating Every Milestone',
      title: 'Graduation Day',
      description: 'We celebrate each learner’s growth, achievement, and bright future.',
      tags: ['Achievement', 'Growth', 'Celebration'],
    },
    {
      src: '/images/giraffe.jpg',
      eyebrow: 'Curiosity Comes Alive',
      title: 'Animal Discovery',
      description: 'Memorable encounters spark curiosity about animals, nature, and the world.',
      tags: ['Discovery', 'Nature', 'Wonder'],
    },
    {
      src: '/images/gardening.jpg',
      eyebrow: 'Growing with Purpose',
      title: 'School Gardening',
      description: 'Learners grow plants, practise patience, and understand responsible care.',
      tags: ['Gardening', 'Responsibility', 'Nature'],
    },
    {
      src: '/images/cultural.jpg',
      eyebrow: 'Proud of Our Diversity',
      title: 'Cultural Celebration',
      description: 'Music, dress, and traditions help learners appreciate culture and community.',
      tags: ['Culture', 'Creativity', 'Belonging'],
    },
    {
      src: '/images/cooking.jpg',
      eyebrow: 'Practical Skills for Life',
      title: 'Cooking Activities',
      description: 'Hands-on food preparation builds teamwork, independence, and safety awareness.',
      tags: ['Cooking', 'Life Skills', 'Teamwork'],
    },
    {
      src: '/images/pp1-class.jpg',
      eyebrow: 'Joyful Early Learning',
      title: 'PP1 Classroom',
      description: 'A warm, engaging classroom where young learners explore through play.',
      tags: ['Early Years', 'Play', 'Discovery'],
    },
    {
      src: '/images/group-photo.jpg',
      eyebrow: 'One Brightside Family',
      title: 'Our School Community',
      description: 'Learners, teachers, and families grow together in a caring community.',
      tags: ['Community', 'Friendship', 'Belonging'],
    },
    {
      src: '/images/.discussion.jpg',
      eyebrow: 'Every Voice Matters',
      title: 'Learning Conversations',
      description: 'Guided discussions encourage learners to share ideas, listen, and think deeply.',
      tags: ['Communication', 'Critical Thinking', 'Collaboration'],
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="background-slideshow" role="region" aria-label="School highlights">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`bg-slide ${index === current ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
          aria-hidden={index !== current}
        >
          <div className="slide-caption" aria-live="polite">
            <span className="slide-eyebrow">{slide.eyebrow}</span>
            <h3>{slide.title}</h3>
            <p>{slide.description}</p>
            <div className="slide-tags">
              {slide.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </div>
      ))}
      <div className="bg-overlay"></div>

      <div className="slide-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? 'true' : undefined}
            aria-pressed={index === current}
          />
        ))}
      </div>
    </div>
  );
}

// ===== HERO =====
function Hero() {
  return (
    <section className="hero" id="home">
      <BackgroundSlideshow />
      <div className="hero-circle hero-circle-1"></div>
      <div className="hero-circle hero-circle-2"></div>
      <div className="hero-circle hero-circle-3"></div>

      <div className="hero-content">
        <div className="hero-logo-top animate-fade-in">
          <img src="/logo.png" alt="Brightside Junior School" className="hero-logo-main" />
        </div>

        <div className="intakes-badge animate-fade-in" style={{ animationDelay: '0.2s' }}>
          📢 INTAKES ONGOING
        </div>

        <h1 className="admissions-headline animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <span className="red-text">Admissions</span>{' '}
          <span className="navy-text">Open!</span>
        </h1>

        <p className="enrolling-text animate-fade-in" style={{ animationDelay: '0.6s' }}>
          Now enrolling from <span className="hl-yellow">PP1</span> to <span className="hl-red">Grade 6</span>
        </p>

        <div className="hero-photos-row animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="photo-card">
            <img src="/images/graduation.jpg" alt="Graduation ceremony" />
          </div>
          <div className="photo-card">
            <img src="/images/swimming.jpg" alt="Swimming lessons" />
          </div>
          <div className="photo-card">
            <img src="/images/cultural.jpg" alt="Cultural day" />
          </div>
        </div>

        <div className="grade-badges animate-fade-in" style={{ animationDelay: '1s' }}>
          <span className="grade-badge blue">PP1</span>
          <span className="grade-badge red">PP2</span>
          <span className="grade-badge blue">Grade 1</span>
          <span className="grade-badge red">Grade 2</span>
          <span className="grade-badge blue">Grade 3</span>
          <span className="grade-badge red">Grade 4</span>
          <span className="grade-badge blue">Grade 5</span>
          <span className="grade-badge red">Grade 6</span>
        </div>

        <p className="tagline animate-fade-in" style={{ animationDelay: '1.2s' }}>
          Learn · Grow · Achieve · Together
        </p>

        <div className="hero-buttons animate-fade-in" style={{ animationDelay: '1.4s' }}>
          <a href={`tel:${SCHOOL_PHONE_TEL}`} className="btn btn-primary">📞 Call {SCHOOL_PHONE_DISPLAY}</a>
          <a href="#programs" className="btn btn-secondary">Our Programs</a>
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section className="about" id="about">
      <AnimatedSection>
        <div className="section-header">
          <span className="overline">Our Story</span>
          <h2>About <span className="navy">Brightside</span></h2>
          <p>For over a decade, we've been dedicated to providing exceptional primary education in a nurturing environment.</p>
        </div>
      </AnimatedSection>

      <div className="about-grid">
        <AnimatedSection delay={200}>
          <div className="about-image">
            <img src="/images/assembly.jpg" alt="Brightside students" />
            <div className="about-badge">
              <div className="num">10+</div>
              <div className="txt">Years of<br/>Excellence</div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={400}>
          <div className="about-content">
            <h3>Where Learning Meets Joy</h3>
            <p>Established in <strong>2014</strong>, Brightside Junior School started with a simple vision: to create a safe, stimulating environment where young children could thrive academically, socially, and emotionally.</p>
            <p>As a dedicated CBE-accredited institution, we focus on nurturing every learner's talents, values, and competencies. Our educators use innovative, learner-centered methods to ensure your child is fully prepared for the future, from PP1 all the way to Grade 6.</p>
            <div className="about-features">
              <div className="about-feature"><span className="icon">🎯</span>Play-Based Learning</div>
              <div className="about-feature"><span className="icon">📚</span>100% CBE Curriculum</div>
              <div className="about-feature"><span className="icon">🏊</span>Swimming Lessons</div>
              <div className="about-feature"><span className="icon">🎭</span>Cultural Activities</div>
              <div className="about-feature"><span className="icon">🔬</span>STEM Exploration</div>
              <div className="about-feature"><span className="icon">🎨</span>Creative Arts</div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ===== PROGRAM ICONS =====
function ProgramIcon({ type }) {
  const commonProps = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '3',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (type === 'pp1') {
    return (
      <svg {...commonProps}>
        <circle cx="32" cy="32" r="20" />
        <circle cx="25" cy="29" r="2" fill="currentColor" stroke="none" />
        <circle cx="39" cy="29" r="2" fill="currentColor" stroke="none" />
        <path d="M24 37c5 5 11 5 16 0" />
        <path d="M32 12V7M20 16l-4-4M44 16l4-4" />
      </svg>
    );
  }

  if (type === 'pp2') {
    return (
      <svg {...commonProps}>
        <rect x="9" y="35" width="21" height="21" rx="3" />
        <rect x="34" y="35" width="21" height="21" rx="3" />
        <rect x="22" y="10" width="21" height="21" rx="3" />
        <path d="M19.5 46h0M44.5 46h0M32.5 21h0" />
      </svg>
    );
  }

  if (type === 'grades-1-2') {
    return (
      <svg {...commonProps}>
        <path d="M32 18c-7-5-15-5-22-2v34c7-3 15-3 22 2 7-5 15-5 22-2V16c-7-3-15-3-22 2Z" />
        <path d="M32 18v34M17 24h8M17 31h8M39 24h8M39 31h8" />
      </svg>
    );
  }

  if (type === 'grades-3-4') {
    return (
      <svg {...commonProps}>
        <path d="M24 10h16M27 10v16L18 48c-2 5 1 8 6 8h16c5 0 8-3 6-8L37 26V10" />
        <path d="M23 42h18M26 35h12" />
        <circle cx="29" cy="47" r="2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (type === 'grades-5-6') {
    return (
      <svg {...commonProps}>
        <path d="m8 25 24-13 24 13-24 13L8 25Z" />
        <path d="M17 31v12c9 8 21 8 30 0V31M56 25v16" />
        <circle cx="56" cy="45" r="3" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M10 43c7-7 14-7 22 0s15 7 22 0" />
      <path d="M10 52c7-7 14-7 22 0s15 7 22 0" />
      <circle cx="43" cy="21" r="7" />
      <path d="m38 27-10 9 8 7 8-10M24 31l-8 5M35 37l-8 8" />
    </svg>
  );
}

// ===== PROGRAMS =====
function Programs() {
  const programs = [
    { title: 'Pre-Primary 1 (PP1)', age: 'Ages 3–4', desc: 'Gentle introduction to structured learning through sensory play, music, and social interaction.', icon: 'pp1' },
    { title: 'Pre-Primary 2 (PP2)', age: 'Ages 4–5', desc: 'Building foundational literacy, numeracy, and social skills through guided play.', icon: 'pp2' },
    { title: 'Grade 1 – 2', age: 'Ages 6–7', desc: 'Structured learning focusing on core subjects, reading fluency, and collaborative projects.', icon: 'grades-1-2' },
    { title: 'Grade 3 – 4', age: 'Ages 8–9', desc: 'Deepening comprehension, mathematical reasoning, and introducing science exploration.', icon: 'grades-3-4' },
    { title: 'Grade 5 – 6', age: 'Ages 10–12', desc: 'Advanced critical thinking, leadership development, and comprehensive exam preparation.', icon: 'grades-5-6' },
    { title: 'Swimming & Sports', age: 'All Grades', desc: 'Weekly swimming lessons and sports activities that build confidence and fitness.', icon: 'swimming' },
  ];

  return (
    <section className="programs" id="programs">
      <AnimatedSection>
        <div className="section-header">
          <span className="overline">What We Offer</span>
          <h2>Our <span className="navy">Programs</span></h2>
          <p>Age-appropriate programs designed to foster growth, creativity, and a lifelong love of learning.</p>
        </div>
      </AnimatedSection>

      <div className="programs-grid">
        {programs.map((p, i) => (
          <AnimatedSection key={i} delay={i * 100}>
            <div className="program-card">
              <div className="program-icon"><ProgramIcon type={p.icon} /></div>
              <h3>{p.title}</h3>
              <span className="age-tag">{p.age}</span>
              <p>{p.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

// ===== GALLERY =====
function Gallery() {
  const items = [
    { src: '/images/assembly.jpg', title: 'School Assembly', tag: 'Leadership', description: 'Learning confidence, belonging, and shared school values.' },
    { src: '/images/indoor swimming.jpg', title: 'Swimming Lessons', tag: 'Physical Education', description: 'Building safe swimming skills and healthy fitness habits.' },
    { src: '/images/recycling.jpg', title: 'Environmental Care', tag: 'Sustainability', description: 'Hands-on projects that teach responsible citizenship.' },
    { src: '/images/water ride.jpg', title: 'Field Trip Adventures', tag: 'Discovery', description: 'Exciting experiences that make learning memorable.' },
    { src: '/images/cleaning.jpg', title: 'Hygiene Day', tag: 'Life Skills', description: 'Practical routines for caring for ourselves and our community.' },
    { src: '/images/graduation.jpg', title: 'Graduation Day', tag: 'Achievement', description: 'Celebrating growth, milestones, and bright futures.' },
  ];

  return (
    <section className="gallery" id="gallery">
      <AnimatedSection>
        <div className="section-header">
          <span className="overline">Life at Brightside</span>
          <h2>School <span className="navy">Gallery</span></h2>
          <p>Glimpses of the joyful moments and exciting activities at our school.</p>
        </div>
      </AnimatedSection>

      <div className="gallery-grid">
        {items.map((item, i) => (
          <AnimatedSection key={i} delay={i * 100}>
            <div className="gallery-item">
              <img src={item.src} alt={item.title} />
              <div className="gallery-overlay">
                <span className="gallery-tag">{item.tag}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

// ===== WHY US =====
function WhyUs() {
  const items = [
    { icon: '👩‍🏫', title: 'Expert Teachers', desc: 'Certified educators passionate about primary education.' },
    { icon: '🏛️', title: 'Modern Facilities', desc: 'Safe classrooms with swimming pool and learning resources.' },
    { icon: '📊', title: 'Small Class Sizes', desc: 'Maximum 15 students per class for personalized attention.' },
    { icon: '🤝', title: 'Parent Partnership', desc: 'Regular updates, meetings, and family engagement events.' },
  ];

  return (
    <section className="why-us">
      <AnimatedSection>
        <div className="section-header">
          <span className="overline">Why Families Love Us</span>
          <h2>Why Choose <span className="white">Brightside?</span></h2>
          <p>We go above and beyond to ensure every child receives the best start.</p>
        </div>
      </AnimatedSection>

      <div className="why-grid">
        {items.map((it, i) => (
          <AnimatedSection key={i} delay={i * 100}>
            <div className="why-card">
              <div className="icon">{it.icon}</div>
              <h4>{it.title}</h4>
              <p>{it.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  const reviews = [
    {
      name: 'Parent testimonial',
      relation: 'Awaiting school confirmation',
      text: 'Placeholder testimonial — replace with a verified parent quote only after the school confirms permission to publish.',
    },
    {
      name: 'Parent testimonial',
      relation: 'Awaiting school confirmation',
      text: 'Placeholder testimonial — replace with a verified parent quote only after the school confirms permission to publish.',
    },
    {
      name: 'Parent testimonial',
      relation: 'Awaiting school confirmation',
      text: 'Placeholder testimonial — replace with a verified parent quote only after the school confirms permission to publish.',
    },
  ];

  return (
    <section className="testimonials">
      <AnimatedSection>
        <div className="section-header">
          <span className="overline">What Parents Say</span>
          <h2>Parent <span className="navy">Testimonials</span></h2>
          <p>These examples are placeholders and require school confirmation before any parent quote is published.</p>
        </div>
      </AnimatedSection>

      <div className="testimonials-grid">
        {reviews.map((r, i) => (
          <AnimatedSection key={i} delay={i * 150}>
            <div className="testimonial-card placeholder">
              <div className="quote">"</div>
              <div className="testimonial-status">Placeholder — confirmation required</div>
              <p>{r.text}</p>
              <div className="testimonial-author">
                <div className="avatar">👤</div>
                <div>
                  <div className="name">{r.name}</div>
                  <div className="relation">{r.relation}</div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

// ===== CONTACT =====
function Contact() {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [formErrors, setFormErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const guardianName = String(data.get('guardianName') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const classGrade = String(data.get('classGrade') || '').trim();
    const errors = {};

    if (guardianName.length < 2) {
      errors.guardianName = 'Please enter the guardian’s name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!classGrade) {
      errors.classGrade = 'Please select a class or grade.';
    }

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before continuing.',
      });
      const firstInvalidField = Object.keys(errors)[0];
      form.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    setStatus({
      type: 'ready',
      message: `Your details are complete. This website cannot send enquiries yet—please call ${SCHOOL_PHONE_DISPLAY} or email ${SCHOOL_EMAIL} to submit them.`,
    });
  };

  return (
    <section className="contact" id="contact">
      <AnimatedSection>
        <div className="section-header">
          <span className="overline">Get In Touch</span>
          <h2>Contact <span className="navy">Us</span></h2>
          <p>We'd love to hear from you. Reach out for admissions, tours, or any questions.</p>
        </div>
      </AnimatedSection>

      <div className="contact-grid">
        <AnimatedSection delay={200}>
          <div className="contact-info">
            <h3>Visit Our Campus</h3>
            <p>We welcome you to visit our beautiful campus and see firsthand why Brightside Junior School is the perfect place for your child.</p>
            <div className="contact-list">
              <div className="contact-item">
                <div className="icon-box">📍</div>
                <div className="details">
                  <h4>Our Location</h4>
                  <p>Moi Drive, Umoja II, Embakasi West, Nairobi</p>
                  <p className="sub">At Umoja Innercore, opposite First Love</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box">📞</div>
                <div className="details">
                  <h4>Phone Number</h4>
                  <p><a href={`tel:${SCHOOL_PHONE_TEL}`} style={{ color: 'inherit', textDecoration: 'none' }}>{SCHOOL_PHONE_DISPLAY}</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box">✉️</div>
                <div className="details">
                  <h4>Email Address</h4>
                  <p><a href={`mailto:${SCHOOL_EMAIL}`} style={{ color: 'inherit', textDecoration: 'none', wordBreak: 'break-all' }}>{SCHOOL_EMAIL}</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box">🕐</div>
                <div className="details">
                  <h4>School Hours</h4>
                  <p>Monday – Friday: 7:00 AM – 5:00 PM</p>
                  <p className="sub">Closed weekends & public holidays</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box">♿</div>
                <div className="details">
                  <h4>Accessibility</h4>
                  <p>Wheelchair-accessible parking lot</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={400}>
          <div className="contact-form" id="admissions">
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guardian-name">Guardian's Name *</label>
                  <input
                    id="guardian-name"
                    name="guardianName"
                    type="text"
                    required
                    placeholder="Your full name"
                    aria-invalid={Boolean(formErrors.guardianName)}
                    aria-describedby={formErrors.guardianName ? 'guardian-name-error' : undefined}
                  />
                  {formErrors.guardianName && <p className="field-error" id="guardian-name-error">{formErrors.guardianName}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="guardian-phone">Phone Number *</label>
                  <input
                    id="guardian-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    placeholder="e.g., 0116901665"
                    aria-invalid={Boolean(formErrors.phone)}
                    aria-describedby={formErrors.phone ? 'guardian-phone-error' : undefined}
                  />
                  {formErrors.phone && <p className="field-error" id="guardian-phone-error">{formErrors.phone}</p>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="guardian-email">Email Address *</label>
                <input
                  id="guardian-email"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  aria-invalid={Boolean(formErrors.email)}
                  aria-describedby={formErrors.email ? 'guardian-email-error' : undefined}
                />
                {formErrors.email && <p className="field-error" id="guardian-email-error">{formErrors.email}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="class-grade">Class / Grade *</label>
                <select
                  id="class-grade"
                  name="classGrade"
                  required
                  defaultValue=""
                  aria-invalid={Boolean(formErrors.classGrade)}
                  aria-describedby={formErrors.classGrade ? 'class-grade-error' : undefined}
                >
                  <option value="" disabled>Select a class or grade</option>
                  <option>PP1</option>
                  <option>PP2</option>
                  <option>Grade 1</option>
                  <option>Grade 2</option>
                  <option>Grade 3</option>
                  <option>Grade 4</option>
                  <option>Grade 5</option>
                  <option>Grade 6</option>
                </select>
                {formErrors.classGrade && <p className="field-error" id="class-grade-error">{formErrors.classGrade}</p>}
              </div>
              <div className="form-group">
                <label htmlFor="enquiry-message">Message (optional)</label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  maxLength={600}
                  placeholder="Tell us about your child or any questions..."
                ></textarea>
              </div>
              {status.type !== 'idle' && (
                <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {status.message}
                </p>
              )}
              <button type="submit" className="btn-submit">
                Check Enquiry Details
              </button>
            </form>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ===== CTA BANNER =====
function CTABanner() {
  return (
    <section className="cta-banner">
      <AnimatedSection>
        <h2>Secure your child's place today!</h2>
        <div className="cta-contacts">
          <a href={`tel:${SCHOOL_PHONE_TEL}`} className="cta-contact-pill phone">
            <span className="icon">📞</span>
            <span>{SCHOOL_PHONE_DISPLAY}</span>
          </a>
          <a href={`mailto:${SCHOOL_EMAIL}`} className="cta-contact-pill email">
            <span className="icon">✉️</span>
            <span>{SCHOOL_EMAIL}</span>
          </a>
        </div>
        <p className="footer-note">Call or email us to enrol — Brightside Junior School</p>
      </AnimatedSection>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/logo.png" alt="Brightside Junior School" className="footer-logo-img" />
          <p>Nurturing young minds with creativity, curiosity, and confidence since 2014. Every child deserves to discover their bright side.</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook" className="social-icon">
              <svg viewBox="0 0 24 24" fill="#1877F2" width="20" height="20"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" className="social-icon">
              <svg viewBox="0 0 24 24" width="20" height="20"><defs><linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#f09433"/><stop offset="25%" stopColor="#e6683c"/><stop offset="50%" stopColor="#dc2743"/><stop offset="75%" stopColor="#cc2366"/><stop offset="100%" stopColor="#bc1888"/></linearGradient></defs><path fill="url(#ig-gradient)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" aria-label="Twitter" className="social-icon">
              <svg viewBox="0 0 24 24" fill="#1DA1F2" width="20" height="20"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Programs</h4>
          <ul>
            <li><a href="#programs">PP1 – PP2</a></li>
            <li><a href="#programs">Grade 1 – 3</a></li>
            <li><a href="#programs">Grade 4 – 6</a></li>
            <li><a href="#programs">Swimming</a></li>
            <li><a href="#programs">Cultural Club</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`tel:${SCHOOL_PHONE_TEL}`}>📞 {SCHOOL_PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${SCHOOL_EMAIL}`}>✉️ Email Us</a></li>
            <li>
              <WhatsAppLink
                message="Hello Brightside Junior School, I would like to make an inquiry."
                fallbackText="📞 WhatsApp unavailable — call us"
              >
                💬 Chat on WhatsApp
              </WhatsAppLink>
            </li>
            <li><a href="#contact">📍 Moi Drive, Umoja II</a></li>
            <li><a href="#contact">🕐 Mon–Fri 7am–5pm</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Brightside Junior School. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

// ===== BRIGHT AI CHATBOT =====
function getBrightResponse(question) {
  const query = question.toLowerCase();

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(query)) {
    return 'Hello! I’m Bright, your Brightside Junior School assistant. I can help with admissions, programs, CBE learning, school hours, visits, fees, and contact details.';
  }
  if (/thank|thanks|appreciate/.test(query)) {
    return 'You’re welcome! If you have another question, I’m here to help.';
  }
  if (/admission|enrol|enroll|join|apply|application/.test(query)) {
    return 'Admissions are ongoing from PP1 to Grade 6. To begin enrollment, call 0116 901 665, email brightsidejuniorschool@gmail.com, or use the contact form. We can also arrange a campus visit.';
  }
  if (/fee|fees|tuition|cost|price|payment/.test(query)) {
    return 'Fees depend on the learner’s program and current intake. Please call 0116 901 665 or email brightsidejuniorschool@gmail.com for the latest fee schedule and payment details.';
  }
  if (/age|old|pp1|pp2|pre-primary|grade 1|grade 2|grade 3|grade 4|grade 5|grade 6/.test(query)) {
    return 'Brightside offers PP1 (ages 3–4), PP2 (ages 4–5), Grade 1–2 (ages 6–7), Grade 3–4 (ages 8–9), and Grade 5–6 (ages 10–12).';
  }
  if (/cbe|curriculum|competency|cbc/.test(query)) {
    return 'Brightside is a CBE-accredited institution. Our Competency-Based Education approach develops knowledge, skills, values, and character through learner-centered activities, projects, and real-life exploration.';
  }
  if (/program|subject|class|learning|teach/.test(query)) {
    return 'Our programs cover PP1 through Grade 6, with play-based learning, literacy, numeracy, STEM exploration, creative arts, cultural activities, and swimming and sports.';
  }
  if (/swim|sport|physical|fitness/.test(query)) {
    return 'Swimming and sports are part of our learning experience. Weekly swimming lessons and sports activities help learners build fitness, confidence, discipline, and teamwork.';
  }
  if (/visit|tour|campus|open day/.test(query)) {
    return 'You are welcome to visit our campus in Moi Drive, Umoja II, Embakasi West, Nairobi. Call 0116 901 665 to arrange a convenient tour.';
  }
  if (/location|where|address|directions|find you/.test(query)) {
    return 'We are located at Moi Drive, Umoja II, Embakasi West, Nairobi—at Umoja Innercore, opposite First Love.';
  }
  if (/hour|time|open|closed|weekend/.test(query)) {
    return 'School hours are Monday–Friday, 7:00 AM–5:00 PM. We are closed on weekends and public holidays.';
  }
  if (/phone|call|telephone|number/.test(query)) {
    return 'You can call or WhatsApp us on 0116 901 665.';
  }
  if (/email|mail/.test(query)) {
    return 'Email us at brightsidejuniorschool@gmail.com. We usually respond during school hours.';
  }
  if (/wheelchair|accessible|accessibility|disability/.test(query)) {
    return 'Our campus has wheelchair-accessible parking. Call us on 0116 901 665 if you have a specific accessibility question so we can prepare for your visit.';
  }
  if (/contact|speak|person|staff|help/.test(query)) {
    return 'For personal assistance, call 0116 901 665, email brightsidejuniorschool@gmail.com, or use the WhatsApp handoff below.';
  }

  return 'I’m not certain about that detail yet. For the most accurate answer, please call 0116 901 665 or use the WhatsApp handoff below. I can also help with admissions, CBE, programs, fees, visits, hours, and location.';
}

function BrightChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bright',
      text: 'Hi! I’m Bright 😊 How can I help you today?',
    },
  ]);
  const messageId = useRef(2);
  const messageEndRef = useRef(null);

  const quickQuestions = [
    'What programs do you offer?',
    'How do I enroll my child?',
    'Where is the school located?',
    'What are your school hours?',
  ];

  useEffect(() => {
    if (open) messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const askBright = (question) => {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;

    const userMessage = { id: messageId.current++, sender: 'user', text: cleanQuestion };
    const brightMessage = {
      id: messageId.current++,
      sender: 'bright',
      text: getBrightResponse(cleanQuestion),
    };

    setMessages((current) => [...current, userMessage, brightMessage]);
    setInput('');
  };

  return (
    <div className={`bright-widget ${open ? 'open' : ''}`}>
      {open && (
        <div className="bright-panel" role="dialog" aria-label="Chat with Bright">
          <div className="bright-panel-header">
            <div className="bright-agent">
              <span className="bright-agent-icon">B</span>
              <div>
                <strong>Bright</strong>
                <span>Brightside AI assistant · Online</span>
              </div>
            </div>
            <button
              type="button"
              className="bright-close"
              onClick={() => setOpen(false)}
              aria-label="Close Bright chat"
            >
              ×
            </button>
          </div>

          <div className="bright-panel-body" aria-live="polite">
            <div className="bright-messages">
              {messages.map((message) => (
                <div key={message.id} className={`bright-message ${message.sender}`}>
                  {message.text}
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>

            {messages.length === 1 && (
              <div className="bright-quick-questions">
                {quickQuestions.map((question) => (
                  <button key={question} type="button" onClick={() => askBright(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}

            <form
              className="bright-message-form"
              onSubmit={(event) => {
                event.preventDefault();
                askBright(input);
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask Bright a question..."
                aria-label="Message Bright"
              />
              <button type="submit" aria-label="Send message">➤</button>
            </form>

            <WhatsAppLink
              className="bright-whatsapp-handoff"
              message="Hello Brightside Junior School, I would like personal assistance."
              fallbackText={`WhatsApp unavailable — call ${SCHOOL_PHONE_DISPLAY}`}
            >
              Need personal help? Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      )}

      <button
        type="button"
        className="bright-float"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? 'Close Bright chat' : 'Chat with Bright'}
        title="Chat with Bright"
        aria-expanded={open}
      >
        {open ? <span className="bright-close-float">×</span> : <span className="bright-launcher">B<span>😊</span></span>}
      </button>
    </div>
  );
}

// ===== SCROLL TO TOP =====
function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className={`scroll-top ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
}

// ===== MAIN APP =====
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Gallery />
      <WhyUs />
      <Testimonials />
      <Contact />
      <CTABanner />
      <Footer />
      <BrightChat />
      <ScrollTop />
    </>
  );
}