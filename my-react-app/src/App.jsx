import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import './App.css'

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */
const GAMES = [
  { name: 'FIFA 26', image: '/fifa-26.avif', genre: 'Sports' },
  { name: 'GTA V', image: '/gta.jpg', genre: 'Action-Adventure' },
  { name: 'Red Dead Redemption 2', image: '/red-dead.jpg', genre: 'Adventure' },
  { name: "Marvel's Spider-Man", image: '/spider.avif', genre: 'Action' },
  { name: 'WWE 2K25', image: '/wwe-25.avif', genre: 'Sports' },
]

const SERVICES = [
  {
    icon: '🎮',
    title: 'PS5 GAMING',
    desc: 'Experience gaming at its finest with our premium PS5 setups. Crystal-clear 4K displays and ultra-fast load times.',
  },
  {
    icon: '🚪',
    title: 'PRIVATE BOOTHS',
    desc: 'Exclusive closed-setup gaming booths perfect for couples, friends, or solo players who want total privacy.',
  },
  {
    icon: '📺',
    title: 'STREAMING ZONE',
    desc: 'Watch Netflix, Disney+ Hotstar, Amazon Prime Video and more on big screens in our comfortable booths.',
  },
  {
    icon: '🍔',
    title: '100+ FOOD OPTIONS',
    desc: 'Never go hungry! Official tie-ups with Frozen Bottle & Krispy Kreme, plus our own extensive menu.',
  },
  {
    icon: '🏆',
    title: '650+ GAMES',
    desc: 'From quick arcade fun to deep story-driven adventures — find your perfect game from our massive library.',
  },
  {
    icon: '💰',
    title: 'JUST ₹50/HOUR',
    desc: 'Premium gaming experience at an unbeatable price. Affordable fun for everyone in Chennai.',
  },
]

const FLOATING_SYMBOLS = [
  '🎮', '🕹️', '🎯', '🏆', '⚔️', '🎲', '💀', '🔥',
  '⭐', '💎', '👾', '🎪', '🏅', '🎖️', '🎮', '🕹️',
  '🎯', '🏆', '⚔️', '🎲',
]

const STATS = [
  { number: 650, suffix: '+', prefix: '', label: 'GAMES' },
  { number: 100, suffix: '+', prefix: '', label: 'FOOD OPTIONS' },
  { number: 50, suffix: '/HR', prefix: '₹', label: 'ONLY' },
  { number: 5, suffix: '', prefix: '', label: 'PS5 SETUPS' },
]

const MARQUEE_ITEMS = [
  { text: 'PS5 GAMING', type: 'green' },
  { text: '650+ GAMES', type: '' },
  { text: 'PRIVATE BOOTHS', type: 'red' },
  { text: '100+ DISHES', type: '' },
  { text: '₹50/HOUR', type: 'green' },
  { text: 'NETFLIX & CHILL', type: '' },
  { text: 'FROZEN BOTTLE', type: 'red' },
  { text: 'KRISPY KREME', type: '' },
  { text: 'VALASARAVAKKAM', type: 'green' },
  { text: 'COUPLES FRIENDLY', type: '' },
  { text: 'APEX GAMING', type: 'red' },
  { text: '4K DISPLAYS', type: '' },
]

/* ═══════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════ */
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

/* ═══════════════════════════════════════════
   REUSABLE COMPONENTS
   ═══════════════════════════════════════════ */
function Section({ children, className = '', id }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`section ${className}`}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
    >
      {children}
    </motion.section>
  )
}

function AnimatedCounter({ end, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let current = 0
    const step = Math.max(1, Math.floor(end / 60))
    const timer = setInterval(() => {
      current += step
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, 30)
    return () => clearInterval(timer)
  }, [inView, end])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

/* ═══════════════════════════════════════════
   LOADING SCREEN
   ═══════════════════════════════════════════ */
function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(timer); return 100 }
        return prev + 2
      })
    }, 30)
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="loading-symbols">
        {FLOATING_SYMBOLS.slice(0, 10).map((s, i) => (
          <span key={i} className="loading-float" style={{
            left: `${10 + i * 9}%`,
            animationDelay: `${i * 0.3}s`,
            fontSize: `${1.5 + Math.random()}rem`,
          }}>{s}</span>
        ))}
      </div>
      <div className="loading-content">
        <h1 className="loading-title">APEX</h1>
        <p className="loading-sub">GAMING CAFE</p>
        <div className="loading-bar-container">
          <div className="loading-bar" style={{ width: `${progress}%` }} />
        </div>
        <p className="loading-text">
          LOADING{'.'.repeat((Math.floor(progress / 10) % 3) + 1)}
        </p>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = ['Home', 'About', 'Services', 'Games', 'Menu', 'Contact']

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          <span className="logo-apex">APEX</span>
          <span className="logo-gaming">GAMING</span>
        </a>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          ))}
          <a href="https://maps.app.goo.gl/KuiGXw2soCycBHV78" target="_blank" rel="noopener noreferrer" className="nav-cta">BOOK NOW</a>
        </div>
        <button className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}

/* ═══════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════ */
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-particles">
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
          }} />
        ))}
      </div>

      <div className="hero-floating-symbols">
        {FLOATING_SYMBOLS.map((symbol, i) => (
          <span key={i} className="floating-symbol" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${8 + Math.random() * 12}s`,
            fontSize: `${1.5 + Math.random() * 2}rem`,
          }}>{symbol}</span>
        ))}
      </div>

      <div className="hero-scanlines" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          🎮 NOW OPEN IN VALASARAVAKKAM
        </motion.div>

        <h1 className="hero-title glitch" data-text="APEX GAMING">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            APEX GAMING
          </motion.span>
        </h1>

        <h2 className="hero-subtitle">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          >
            C A F E
          </motion.span>
        </h2>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2 }}
        >
          PS5 • 650+ Games • Private Booths • 100+ Dishes
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.3 }}
        >
          <a href="https://maps.app.goo.gl/KuiGXw2soCycBHV78" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <span className="btn-icon">🎮</span> BOOK NOW
          </a>
          <a href="#games" className="btn btn-outline">
            <span className="btn-icon">🕹️</span> EXPLORE GAMES
          </a>
        </motion.div>

        <motion.div
          className="hero-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.6 }}
        >
          <a href="https://maps.app.goo.gl/KuiGXw2soCycBHV78" target="_blank" rel="noopener noreferrer">
            📍 64, Arcot Rd, Valasaravakkam, Chennai
          </a>
          <span style={{ margin: '0 15px', color: '#333' }}>|</span>
          <a href="tel:+917200660917">📞 +91 72006 60917</a>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
      >
        <span>SCROLL DOWN</span>
        <div className="scroll-arrow" />
      </motion.div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   STATS SECTION
   ═══════════════════════════════════════════ */
function Stats() {
  return (
    <Section className="stats-section" id="stats">
      <div className="stats-grid">
        {STATS.map((stat, i) => (
          <motion.div key={i} className="stat-card" variants={scaleIn}>
            <div className="stat-number">
              <AnimatedCounter end={stat.number} prefix={stat.prefix} suffix={stat.suffix} />
            </div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   MARQUEE
   ═══════════════════════════════════════════ */
function Marquee() {
  const content = MARQUEE_ITEMS.map((item, i) => (
    <span key={i} className={`marquee-item ${item.type}`}>{item.text}</span>
  ))

  return (
    <div className="marquee-section">
      <div className="marquee-track">
        <div className="marquee-content">
          {content}
          <span className="marquee-dot">◆</span>
        </div>
        <div className="marquee-content">
          {content}
          <span className="marquee-dot">◆</span>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════
   ABOUT SECTION
   ═══════════════════════════════════════════ */
function About() {
  return (
    <Section className="about-section" id="about">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-tag">⚔️ WHO WE ARE</span>
        <h2 className="section-title">WELCOME TO <span className="text-green">APEX</span></h2>
        <div className="title-line" />
      </motion.div>

      <div className="about-grid">
        <motion.div className="about-text" variants={fadeLeft}>
          <p className="about-main">
            Apex Gaming Cafe is coming to <strong>Valasaravakkam</strong> with one clear idea:
            a place made for people who truly love to play.
          </p>
          <p>
            We have <span className="text-green">PS5 setups</span> with <span className="text-red">600+ games</span>,
            so whether you want quick fun or a deep story, you will always find something that suits your mood.
          </p>
          <p>
            For privacy, we have special <span className="text-green">Gaming Booths</span> with a comfortable
            closed setup where friends or couples can play or watch
            <span className="text-red"> Netflix, Hotstar, Prime Video</span>, and more.
          </p>
          <p>
            When you feel hungry, we have <span className="text-green">100+ food options</span> with official
            tie-ups with <span className="text-red">Frozen Bottle</span> and <span className="text-red">Krispy Kreme</span>.
          </p>
          <div className="about-cta">
            <a href="https://maps.app.goo.gl/KuiGXw2soCycBHV78" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              🎮 VISIT US TODAY
            </a>
          </div>
        </motion.div>

        <motion.div className="about-features" variants={fadeRight}>
          <div className="feature-card">
            <span className="feature-icon">🎮</span>
            <div>
              <h4>PREMIUM PS5</h4>
              <p>Next-gen gaming consoles with 4K displays</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🔒</span>
            <div>
              <h4>PRIVATE ROOMS</h4>
              <p>Enclosed booths for couples & friend groups</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🍕</span>
            <div>
              <h4>FOOD PARADISE</h4>
              <p>100+ dishes from top brands</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="feature-icon">💸</span>
            <div>
              <h4>BUDGET FRIENDLY</h4>
              <p>Starting at just ₹50 per hour</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   SERVICES SECTION
   ═══════════════════════════════════════════ */
function Services() {
  return (
    <Section className="services-section" id="services">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-tag">🏆 WHAT WE OFFER</span>
        <h2 className="section-title">OUR <span className="text-red">SERVICES</span></h2>
        <div className="title-line red" />
      </motion.div>

      <div className="services-grid">
        {SERVICES.map((service, i) => (
          <motion.div key={i} className="service-card" variants={fadeUp}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <div className="service-glow" />
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   GAMES CAROUSEL
   ═══════════════════════════════════════════ */
function GamesCarousel() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % GAMES.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [isPaused])

  const goTo = (index) => setCurrent(index)
  const goPrev = () => setCurrent(prev => (prev - 1 + GAMES.length) % GAMES.length)
  const goNext = () => setCurrent(prev => (prev + 1) % GAMES.length)

  return (
    <Section className="games-section" id="games">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-tag">🕹️ GAME LIBRARY</span>
        <h2 className="section-title">650+ <span className="text-green">GAMES</span> TO PLAY</h2>
        <div className="title-line" />
        <p className="section-subtitle">From intense action to chill sports — we have it all</p>
      </motion.div>

      <motion.div
        className="carousel"
        variants={scaleIn}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="carousel-viewport">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="carousel-slide"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <img src={GAMES[current].image} alt={GAMES[current].name} />
              <div className="carousel-overlay">
                <span className="game-genre">{GAMES[current].genre}</span>
                <h3 className="game-name">{GAMES[current].name}</h3>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button className="carousel-btn prev" onClick={goPrev}>❮</button>
        <button className="carousel-btn next" onClick={goNext}>❯</button>

        <div className="carousel-dots">
          {GAMES.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === current ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </motion.div>

      <motion.div className="games-thumbs" variants={fadeUp}>
        {GAMES.map((game, i) => (
          <button
            key={i}
            className={`game-thumb ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
          >
            <img src={game.image} alt={game.name} />
            <span>{game.name}</span>
          </button>
        ))}
      </motion.div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   PRICING SECTION
   ═══════════════════════════════════════════ */
function Pricing() {
  return (
    <Section className="pricing-section" id="pricing">
      <div className="pricing-content">
        <motion.div className="pricing-left" variants={fadeLeft}>
          <span className="section-tag">💰 PRICING</span>
          <h2 className="section-title">UNBEATABLE <span className="text-green">VALUE</span></h2>
          <div className="title-line" />
          <p>
            Premium PS5 gaming experience at the most affordable price in Chennai.
            No hidden charges, no minimum spend. Just pure gaming fun.
          </p>
          <ul className="pricing-perks">
            <li>✅ PS5 Console Access</li>
            <li>✅ 650+ Game Library</li>
            <li>✅ Comfortable Seating</li>
            <li>✅ AC Environment</li>
            <li>✅ High-Speed WiFi</li>
          </ul>
        </motion.div>

        <motion.div className="pricing-card" variants={scaleIn}>
          <div className="pricing-badge">MOST POPULAR</div>
          <div className="pricing-amount">
            <span className="currency">₹</span>
            <span className="price">50</span>
            <span className="period">/HOUR</span>
          </div>
          <p className="pricing-tagline">JUST FIFTY RUPEES!</p>
          <div className="pricing-divider" />
          <div className="pricing-features">
            <p>🎮 Full PS5 Access</p>
            <p>🎯 Choose Any Game</p>
            <p>❄️ AC Comfort</p>
            <p>📶 Free WiFi</p>
          </div>
          <a href="https://maps.app.goo.gl/KuiGXw2soCycBHV78" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-full">
            BOOK YOUR SLOT NOW
          </a>
        </motion.div>
      </div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   MENU / FOOD SECTION
   ═══════════════════════════════════════════ */
function MenuSection() {
  return (
    <Section className="menu-section" id="menu">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-tag">🍔 FOOD & DRINKS</span>
        <h2 className="section-title">100+ <span className="text-red">DISHES</span></h2>
        <div className="title-line red" />
        <p className="section-subtitle">Game hard, eat well. Fuel your gaming sessions.</p>
      </motion.div>

      <div className="menu-grid">
        <motion.div className="menu-card" variants={fadeUp}>
          <div className="menu-icon">🧊</div>
          <h3>FROZEN BOTTLE</h3>
          <p>Official tie-up! Enjoy amazing shakes, thick shakes, dessert jars, and more while you game.</p>
          <div className="menu-tag">PARTNER</div>
        </motion.div>

        <motion.div className="menu-card" variants={fadeUp}>
          <div className="menu-icon">🍩</div>
          <h3>KRISPY KREME</h3>
          <p>Fresh donuts and premium coffee to keep your energy levels up during intense gaming sessions.</p>
          <div className="menu-tag">PARTNER</div>
        </motion.div>

        <motion.div className="menu-card" variants={fadeUp}>
          <div className="menu-icon">🍕</div>
          <h3>SNACKS & MEALS</h3>
          <p>From quick bites to full meals — burgers, pizzas, wraps, fries, and 100+ more options to choose from.</p>
          <div className="menu-tag">IN-HOUSE</div>
        </motion.div>

        <motion.div className="menu-card" variants={fadeUp}>
          <div className="menu-icon">☕</div>
          <h3>BEVERAGES</h3>
          <p>Hot coffee, cold drinks, fresh juices, milkshakes, and energy drinks to fuel your gaming marathon.</p>
          <div className="menu-tag">IN-HOUSE</div>
        </motion.div>
      </div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   GALLERY SECTION
   ═══════════════════════════════════════════ */
function Gallery() {
  return (
    <Section className="gallery-section" id="gallery">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-tag">📸 GALLERY</span>
        <h2 className="section-title">OUR <span className="text-green">GAMING</span> SETUP</h2>
        <div className="title-line" />
        <p className="section-subtitle">Take a peek at our premium gaming space</p>
      </motion.div>

      <div className="gallery-grid">
        {GAMES.map((game, i) => (
          <motion.div
            key={i}
            className={`gallery-item ${i === 0 ? 'large' : ''}`}
            variants={scaleIn}
          >
            <img src={game.image} alt={game.name} />
            <div className="gallery-overlay">
              <span>{game.name}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   CONTACT SECTION
   ═══════════════════════════════════════════ */
function Contact() {
  return (
    <Section className="contact-section" id="contact">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-tag">📍 FIND US</span>
        <h2 className="section-title">GET IN <span className="text-red">TOUCH</span></h2>
        <div className="title-line red" />
      </motion.div>

      <div className="contact-grid">
        <motion.div className="contact-info" variants={fadeLeft}>
          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>ADDRESS</h3>
            <p>
              64, Arcot Rd, Thandavamoorthy Nagar,<br />
              Valasaravakkam, Chennai,<br />
              Tamil Nadu 600087
            </p>
            <a
              href="https://maps.app.goo.gl/KuiGXw2soCycBHV78"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              style={{ marginTop: '15px' }}
            >
              OPEN IN MAPS →
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>CALL US</h3>
            <div className="phone-numbers">
              <a href="tel:+917200660917">+91 72006 60917</a>
              <a href="tel:+917358580180">+91 73585 80180</a>
              <a href="tel:+919940317093">+91 99403 17093</a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">🕐</div>
            <h3>HOURS</h3>
            <p>Open Daily<br />10:00 AM — 12:00 AM</p>
          </div>
        </motion.div>

        <motion.div className="contact-map" variants={fadeRight}>
          <iframe
            src="https://maps.google.com/maps?q=64+Arcot+Rd+Thandavamoorthy+Nagar+Valasaravakkam+Chennai+Tamil+Nadu+600087&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Apex Gaming Cafe Location"
          />
        </motion.div>
      </div>
    </Section>
  )
}

/* ═══════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <h3>
              <span className="text-green">APEX</span> GAMING{' '}
              <span className="text-red">CAFE</span>
            </h3>
            <p>
              A place made for people who truly love to play. PS5 setups, 650+ games,
              private booths, and 100+ food options — all starting at just ₹50/hour.
            </p>
            <div className="footer-symbols">
              🎮 🕹️ 🏆 ⚔️ 💎 👾
            </div>
          </div>

          <div className="footer-links">
            <h4>QUICK LINKS</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#games">Games</a>
            <a href="#menu">Menu</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h4>CONTACT</h4>
            <p>📍 64, Arcot Rd, Valasaravakkam, Chennai 600087</p>
            <a href="tel:+917200660917">📞 +91 72006 60917</a>
            <a href="tel:+917358580180">📞 +91 73585 80180</a>
            <a href="tel:+919940317093">📞 +91 99403 17093</a>
            <a
              href="https://maps.app.goo.gl/KuiGXw2soCycBHV78"
              target="_blank"
              rel="noopener noreferrer"
            >
              🗺️ Open in Google Maps
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-line" />
          <p>© 2025 Apex Gaming Cafe. All Rights Reserved. | Made with 🎮 in Chennai</p>
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════ */
export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <LoadingScreen key="loading" />
      ) : (
        <motion.div
          key="app"
          className="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <Hero />
          <Stats />
          <Marquee />
          <About />
          <Services />
          <GamesCarousel />
          <Pricing />
          <MenuSection />
          <Gallery />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
