import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  Menu, X, Search, ShoppingBag, ArrowUpRight,
  ArrowRight, Zap, Gamepad2, Headphones,
  ShieldCheck, Truck, RotateCcw, ChevronLeft,
  ChevronRight, Star, Plus,
  Mail, MapPin, Phone, Clock
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    name: "Phantom X Controller",
    type: "CONTROLLERS",
    price: "₹4,999",
    old: "₹5,999",
    tag: "BEST SELLER",
    emoji: "🎮",
    tone: "violet"
  },
  {
    id: 2,
    name: "Nebula Pro Headset",
    type: "AUDIO",
    price: "₹6,499",
    old: "₹7,499",
    tag: "NEW DROP",
    emoji: "🎧",
    tone: "cyan"
  },
  {
    id: 3,
    name: "Nova Mechanical RGB",
    type: "KEYBOARDS",
    price: "₹7,999",
    old: "₹9,499",
    tag: "HOT",
    emoji: "⌨️",
    tone: "pink"
  },
  {
    id: 4,
    name: "Spectre Gaming Mouse",
    type: "ACCESSORIES",
    price: "₹2,799",
    old: "₹3,499",
    tag: "LIMITED",
    emoji: "🖱️",
    tone: "orange"
  },
  {
    id: 5,
    name: "UltraView 27 Monitor",
    type: "MONITORS",
    price: "₹18,999",
    old: "₹22,999",
    tag: "PRO PICK",
    emoji: "🖥️",
    tone: "blue"
  },
  {
    id: 6,
    name: "Pulse RGB Speaker",
    type: "AUDIO",
    price: "₹3,299",
    old: "₹3,999",
    tag: "TRENDING",
    emoji: "🔊",
    tone: "green"
  }
];

const categories = [
  { name: "Controllers", icon: "🎮" },
  { name: "Headsets", icon: "🎧" },
  { name: "Keyboards", icon: "⌨️" },
  { name: "Monitors", icon: "🖥️" },
  { name: "Accessories", icon: "🕹️" }
];

function SectionTitle({ eyebrow, title, accent, copy }) {
  return (
    <div className="section-title" data-aos="fade-up">
      <span className="eyebrow">
        <i /> {eyebrow}
      </span>

      <h2>
        {title} <em>{accent}</em>
      </h2>

      {copy && <p>{copy}</p>}
    </div>
  );
}

// NUMBER COUNTER ANIMATION
function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0
}) {
  const numberRef = useRef(null);

  useEffect(() => {
    const counter = { value: 0 };

    const animation = gsap.to(counter, {
      value: Number(value),
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.textContent =
            prefix + counter.value.toFixed(decimals) + suffix;
        }
      },
      scrollTrigger: {
        trigger: numberRef.current,
        start: "top 90%",
        once: true
      }
    });

    return () => {
      animation.kill();
    };
  }, [value, prefix, suffix, decimals]);

  return (
    <span ref={numberRef}>
      {prefix}{(0).toFixed(decimals)}{suffix}
    </span>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeCategory, setActiveCategory] = useState("ALL GEAR");
  const [activeSlide, setActiveSlide] = useState(0);
  const [cursor, setCursor] = useState({ x: -200, y: -200 });
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const heroRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 850,
      once: true,
      offset: 70,
      easing: "ease-out-cubic"
    });

    const ctx = gsap.context(() => {

      gsap.from(".hero-copy > *", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.13,
        ease: "power3.out",
        delay: 0.2
      });

      gsap.to(".hero-orb.orb-one", {
        y: -35,
        x: 22,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".hero-orb.orb-two", {
        y: 28,
        x: -18,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".hero-product", {
        y: -18,
        rotate: 3,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.utils.toArray(".parallax-glow").forEach((el) => {
        gsap.to(el, {
          yPercent: -24,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      });

      gsap.from(".scroll-expand-panel", {
        scale: 0.82,
        borderRadius: "42px",
        scrollTrigger: {
          trigger: ".scroll-expand-section",
          start: "top 75%",
          end: "center center",
          scrub: 1
        }
      });

      gsap.from(".feature-word", {
        x: -70,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".feature-section",
          start: "top 70%"
        }
      });

    }, heroRef);

    const move = (e) => {
      setCursor({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", move);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", move);
    };

  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [activeCategory, activeSlide]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const filteredProducts = products.filter((p) =>
    (
      activeCategory === "ALL GEAR" ||
      p.type === activeCategory
    ) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const nextProduct = () => {
    setActiveProduct((v) => (v + 1) % products.length);
  };

  const prevProduct = () => {
    setActiveProduct((v) =>
      (v - 1 + products.length) % products.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((v) => (v + 1) % categories.length);
  };

  const prevSlide = () => {
    setActiveSlide((v) =>
      (v - 1 + categories.length) % categories.length
    );
  };

  return (
    <div className="app-shell" ref={heroRef}>

      {/* BACKGROUND ANIMATION */}

      <div className="ambient-bg">
        <div className="ambient-grid" />
        <div className="ambient-blob blob-a" />
        <div className="ambient-blob blob-b" />
        <div className="ambient-blob blob-c" />
        <div className="scan-line" />
      </div>

      <div
        className="cursor-glow"
        style={{
          left: cursor.x,
          top: cursor.y
        }}
      />

      {/* NAVBAR */}

      <header className="site-header">

        <a className="brand" href="#home">
          <span className="brand-mark">
            <Gamepad2 size={23} />
          </span>

          <span>
            GAME<span className="brand-light">SHOP</span>
          </span>
        </a>

        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Why us</a>
          <a href="#community" onClick={() => setMenuOpen(false)}>Community</a>
        </nav>

        <div className="header-actions">

          <button
            className="icon-btn search-btn"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search size={19} />
          </button>

          <a href="#products" className="cart-btn">
            <ShoppingBag size={18} />
            <span>Cart</span>
            <b>{cart.length}</b>
          </a>

          <button
            className="mobile-menu icon-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>

        {searchOpen && (
          <div className="search-pop">
            <Search size={17} />

            <input
              autoFocus
              placeholder="Search gaming gear..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                document.querySelector("#products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />

            <button onClick={() => {
              setQuery("");
              setSearchOpen(false);
            }}>
              Close
            </button>
          </div>
        )}

      </header>

      <main>

      {/* HERO SECTION */}

      <section className="hero-section" id="home">

        <div className="hero-content">

          <div className="hero-copy">

            <span className="hero-kicker">
              <span className="live-dot" />
              THE NEXT LEVEL STARTS HERE
            </span>

            <h1>
              GEAR UP.
              <br />
              <span>GAME ON.</span>
              <br />
              REPEAT.
            </h1>

            <p className="hero-description">
              Your setup deserves legendary gear.
              Discover high-performance gaming essentials
              built for every clutch, every win, every moment.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#products">
                Explore collection
                <ArrowUpRight size={18} />
              </a>

              <a className="text-btn" href="#categories">
                Discover gear
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>
                  <AnimatedNumber value={2.5} suffix="K+" decimals={1} />
                </strong>
                <small>GAMERS EQUIPPED</small>
              </div>

              <div>
                <strong>
                  <AnimatedNumber value={120} suffix="+" />
                </strong>
                <small>PREMIUM PRODUCTS</small>
              </div>

              <div>
                <strong>
                  <AnimatedNumber value={4.9} suffix="/5" decimals={1} />
                </strong>
                <small>PLAYER RATING</small>
              </div>
            </div>

          </div>

          <div className="hero-visual">

            <div className="hero-orb orb-one" />
            <div className="hero-orb orb-two" />

            <div className="hero-ring ring-one" />
            <div className="hero-ring ring-two" />

            <div className="hero-product">

              <div className="product-aura" />

              <div className="hero-controller">
                🎮
              </div>

              <div className="hero-product-label">
                <span>GS / SERIES X-01</span>
                <b>PHANTOM<br />CONTROLLER</b>
                <small>PRECISION. POWER. CONTROL.</small>
              </div>

            </div>

            <div className="float-tag tag-top">
              <Zap size={15} />
              PRO PERFORMANCE
            </div>

          </div>

        </div>

      </section>

      {/* MOVING TEXT */}

      <section className="ticker-section">
        <div className="ticker-track">
          {[1, 2].map((item) => (
            <div className="ticker-row" key={item}>
              <span>LEVEL UP YOUR SETUP</span>
              <b>✳</b>
              <span>PLAY WITHOUT LIMITS</span>
              <b>✳</b>
              <span>BUILT FOR THE WIN</span>
              <b>✳</b>
            </div>
          ))}
        </div>
      </section>

      {/* CIRCULAR CAROUSEL */}

      <section className="categories-section section-wrap" id="categories">

        <SectionTitle
          eyebrow="FIND YOUR EDGE"
          title="PICK YOUR"
          accent="WEAPON."
          copy="Every player has a style. Find the gear that matches yours."
        />

        <div className="category-stage">

          <button className="round-arrow" onClick={prevSlide}>
            <ChevronLeft />
          </button>

          <div className="category-cards">

            {categories.map((cat, i) => (
              <button
                key={cat.name}
                className={`category-card ${
                  i === activeSlide ? "category-active" : ""
                }`}
                onClick={() => {
                  setActiveSlide(i);
                  setActiveCategory(cat.name.toUpperCase());
                  document.querySelector("#products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="category-emoji">{cat.icon}</span>
                <strong>{cat.name}</strong>
                <span className="category-arrow" />
              </button>
            ))}

          </div>

          <button className="round-arrow" onClick={nextSlide}>
            <ChevronRight />
          </button>

        </div>

        <div className="category-progress">
          <div>
            <i style={{
              width: `${(activeSlide + 1) / categories.length * 100}%`
            }} />
          </div>
        </div>

      </section>

      {/* PRODUCTS SECTION */}

      <section className="products-section section-wrap" id="products">

        <div className="products-heading">

          <SectionTitle
            eyebrow="THE LOADOUT"
            title="PLAYER"
            accent="FAVORITES."
            copy="Handpicked gear that brings your A-game to every session."
          />

        </div>

        <div className="product-filters">

          {[
            "ALL GEAR",
            "CONTROLLERS",
            "AUDIO",
            "KEYBOARDS",
            "ACCESSORIES",
            "MONITORS"
          ].map((f) => (
            <button
              key={f}
              className={activeCategory === f ? "filter-active" : ""}
              onClick={() => setActiveCategory(f)}
            >
              {f}
            </button>
          ))}

        </div>

        <div className="product-grid">

          {filteredProducts.map((p, i) => (
            <article
              className="product-card"
              key={p.id}
              data-aos="fade-up"
              data-aos-delay={i * 70}
            >

              <div className={`product-art ${p.tone}`}>

                <span className="product-tag">{p.tag}</span>

                <span className="product-emoji">{p.emoji}</span>

                <span className="art-orbit orbit-a" />
                <span className="art-orbit orbit-b" />

                <button
                  className="quick-add"
                  onClick={() => addToCart(p)}
                >
                  <Plus size={19} />
                </button>

              </div>

              <div className="product-info">

                <span>{p.type}</span>

                <h3>{p.name}</h3>

                <div className="product-bottom">
                  <div>
                    <b>{p.price}</b>
                    <del>{p.old}</del>
                  </div>
                </div>

              </div>

            </article>
          ))}

          {filteredProducts.length === 0 && (
            <p className="empty-state">
              No gear found.
            </p>
          )}

        </div>

      </section>

      {/* SCROLL EXPAND */}

      <section className="scroll-expand-section">

        <div className="scroll-expand-panel">

          <div className="expand-copy" data-aos="fade-right">

            <span className="eyebrow">
              <i /> BUILT FOR THE OBSESSED
            </span>

            <h2>
              DON'T JUST
              <br />
              PLAY THE <em>GAME.</em>
              <br />
              OWN IT.
            </h2>

            <p>
              From your first setup to your championship-ready
              battlestation, we're here for every upgrade
              along the way.
            </p>

            <a className="primary-btn" href="#products">
              Upgrade your setup
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="expand-art">
            <div className="expand-circle circle-one" />
            <div className="expand-circle circle-two" />
            <div className="expand-device">🎧</div>
            <span className="expand-caption">
              IMMERSIVE AUDIO / 360°
            </span>
          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="feature-section section-wrap" id="features">

        <div className="feature-intro">

          <span className="eyebrow">
            <i /> THE GAME SHOP DIFFERENCE
          </span>

          <h2>
            <span className="feature-word">MORE THAN</span>
            <span className="feature-word">JUST GEAR.</span>
            <span className="feature-word feature-accent">IT'S YOUR</span>
            <span className="feature-word feature-accent">ADVANTAGE.</span>
          </h2>

        </div>

        <div className="feature-list">

          {[
            {
              icon: <Zap />,
              title: "Performance first",
              text: "Purpose-built tech for speed, accuracy and total control."
            },
            {
              icon: <ShieldCheck />,
              title: "Quality you can trust",
              text: "Carefully selected products tested for serious play."
            },
            {
              icon: <Truck />,
              title: "Fast delivery",
              text: "Your next upgrade gets to your door without the wait."
            },
            {
              icon: <RotateCcw />,
              title: "Player-friendly support",
              text: "Real help, easy returns and a smooth shopping experience."
            }
          ].map((feature, i) => (
            <div
              className="feature-row"
              key={feature.title}
              data-aos="fade-left"
            >

              <span>
                <AnimatedNumber value={i + 1} prefix="0" />
              </span>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>

              <ArrowUpRight />

            </div>
          ))}

        </div>

      </section>

      {/* CURSOR GRID */}

      <section className="cursor-grid-section">

        <div
          className="cursor-grid-bg"
          style={{
            "--mx": `${cursor.x}px`,
            "--my": `${cursor.y}px`
          }}
        />

        <div className="cursor-grid-content" data-aos="zoom-in">

          <span className="eyebrow">
            <i /> YOUR ARENA. YOUR RULES.
          </span>

          <h2>
            READY TO
            <br />
            <em>RESPAWN?</em>
          </h2>

          <p>Make your next session your best one yet.</p>

          <a className="primary-btn" href="#products">
            Find your next upgrade
            <ArrowUpRight size={18} />
          </a>

        </div>

      </section>

      {/* PRODUCT CAROUSEL */}

      <section className="showcase-section section-wrap">

        <SectionTitle
          eyebrow="THE SPOTLIGHT"
          title="MEET THE"
          accent="ELITE."
          copy="A closer look at the gear that changes the way you play."
        />

        <div className="showcase-layout">

          <div className="showcase-main">

            <div className="showcase-visual">

              <div className="showcase-glow" />

              <span className="showcase-label">
                FEATURED
              </span>

              <div className="showcase-emoji" key={activeProduct}>
                {products[activeProduct].emoji}
              </div>

              <div className="showcase-watermark">GS</div>

              <div className="showcase-controls">

                <button onClick={prevProduct}>
                  <ChevronLeft />
                </button>

                <button onClick={nextProduct}>
                  <ChevronRight />
                </button>

              </div>

            </div>

            <div className="showcase-details">

              <div>
                <span>{products[activeProduct].type}</span>

                <h3>{products[activeProduct].name}</h3>

                <p>
                  Designed to give every move a little more precision.
                  Discover the difference with Game Shop performance gear.
                </p>
              </div>

              <div className="showcase-buy">

                <strong>{products[activeProduct].price}</strong>

                <button
                  className="primary-btn"
                  onClick={() => addToCart(products[activeProduct])}
                >
                  Add to cart
                  <ShoppingBag size={17} />
                </button>

              </div>

            </div>

          </div>

          <div className="showcase-side">

            {products.slice(0, 4).map((p, i) => (
              <button
                key={p.id}
                className={`showcase-thumb ${
                  activeProduct === i ? "thumb-active" : ""
                }`}
                onClick={() => setActiveProduct(i)}
              >

                <span>{p.emoji}</span>

                <div>
                  <small>
                    <AnimatedNumber value={i + 1} prefix="0" />
                    {" / "}{p.type}
                  </small>
                  <b>{p.name}</b>
                </div>

                <ArrowUpRight size={17} />

              </button>
            ))}

            <div className="showcase-note">
              <Star size={17} fill="currentColor" />
              PLAYER TESTED. GAME APPROVED.
            </div>

          </div>

        </div>

      </section>

      {/* ANIMATED LIST */}

      <section className="animated-list-section section-wrap">

        <SectionTitle
          eyebrow="HOW IT WORKS"
          title="YOUR NEXT"
          accent="LEVEL."
          copy="Three simple steps between you and a better setup."
        />

        <div className="steps-list">

          {[
            {
              icon: "🔎",
              title: "Find your gear",
              text: "Explore a curated collection for your play style.",
              status: "DISCOVER"
            },
            {
              icon: "🛒",
              title: "Build your loadout",
              text: "Choose your favourites and get your setup ready.",
              status: "CUSTOMIZE"
            },
            {
              icon: "🏆",
              title: "Own every match",
              text: "Plug in, power up and make every session count.",
              status: "LEVEL UP"
            }
          ].map((step, i) => (
            <div
              className="step-item"
              key={step.title}
              data-aos="fade-up"
            >

              <span className="step-no">
                <AnimatedNumber value={i + 1} prefix="0" />
              </span>

              <div className="step-icon">{step.icon}</div>

              <div className="step-text">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>

              <span className="step-status">{step.status}</span>

              <ArrowUpRight />

            </div>
          ))}

        </div>

      </section>

      {/* CARD SWAP */}

      <section className="card-swap-section section-wrap">

        <div className="card-swap-copy" data-aos="fade-right">

          <span className="eyebrow">
            <i /> THE PLAYER'S PICK
          </span>

          <h2>
            WHAT'S IN
            <br />
            YOUR <em>LOADOUT?</em>
          </h2>

          <p>
            Swap through the essentials and build a setup
            that feels like yours.
          </p>

          <div className="swap-controls">

            <button onClick={prevProduct}>
              <ChevronLeft />
            </button>

            <button onClick={nextProduct}>
              <ChevronRight />
            </button>

          </div>

        </div>

        <div className="swap-stack">

          {[2, 1, 0].map((offset) => {

            const product =
              products[(activeProduct + offset) % products.length];

            return (
              <div
                key={offset}
                className={`swap-card swap-card-${offset}`}
                onClick={nextProduct}
              >

                <div className="swap-card-top">
                  <span>GAME SHOP / ESSENTIALS</span>
                </div>

                <div className="swap-card-emoji">
                  {product.emoji}
                </div>

                <div className="swap-card-bottom">

                  <div>
                    <small>{product.type}</small>
                    <h3>{product.name}</h3>
                  </div>

                </div>

              </div>
            );

          })}

        </div>

      </section>

      {/* COMMUNITY */}

      <section className="community-section" id="community">

        <div className="community-glow parallax-glow" />

        <div className="community-content" data-aos="zoom-in">

          <span className="eyebrow">
            <i /> JOIN THE PLAYER COMMUNITY
          </span>

          <h2>
            YOUR GAME.
            <br />
            <em>YOUR LEGACY.</em>
          </h2>

          <p>
            Great players don't wait for the perfect moment.
            They create it.
          </p>

          <a href="#products" className="primary-btn">
            Start your upgrade
            <ArrowUpRight size={18} />
          </a>

        </div>

        <div className="community-stats">

          <div>
  <strong className="community-big-number">
    <AnimatedNumber value={24} suffix="/7" />
  </strong>
  <span>PLAYER SUPPORT</span>
</div>

<div>
  <strong className="community-big-number">
    <AnimatedNumber value={100} suffix="%" />
  </strong>
  <span>GAMER ENERGY</span>
</div>

          <div>
            <strong>GG</strong>
            <span>GOOD GEAR. GREAT GAME.</span>
          </div>

        </div>

      </section>

      </main>

      {/* FOOTER */}

      <footer className="site-footer" id="footer">

        <div className="footer-main">

          <div className="footer-brand-column">

            <a className="brand" href="#home">
              <span className="brand-mark">
                <Gamepad2 size={23} />
              </span>

              <span>
                GAME<span className="brand-light">SHOP</span>
              </span>
            </a>

            <p className="footer-description">
              Gear up for the moments that make you a legend.
              Discover powerful gaming accessories, build your dream setup,
              and take every gaming session to the next level.
            </p>

            <div className="footer-socials">

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                <span className="social-text-icon instagram-icon" aria-hidden="true">◎</span>
              </a>

              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                <span className="facebook-icon" aria-hidden="true">f</span>
              </a>

              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
                <span className="social-text-icon youtube-icon" aria-hidden="true">▶</span>
              </a>

            </div>

          </div>

          <div className="footer-column">
            <h3>EXPLORE</h3>
            <a href="#home">Home</a>
            <a href="#products">Shop All Products</a>
            <a href="#categories">Gaming Categories</a>
            <a href="#features">Why Choose Us</a>
            <a href="#community">Our Community</a>
          </div>

          <div className="footer-column">
            <h3>CUSTOMER SUPPORT</h3>
            <a href="#footer">FAQs</a>
            <a href="#footer">Shipping Information</a>
            <a href="#footer">Returns & Refunds</a>
            <a href="#footer">Warranty Information</a>
            <a href="#footer">Order Tracking</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>GET IN TOUCH</h3>

            <a href="mailto:uday@gameshop.com">
              <Mail size={16} />
              uday@gameshop.com
            </a>

            <a href="tel:+919342568375">
              <Phone size={16} />
              +91 93425 68375
            </a>

            <span>
              <MapPin size={16} />
              Krishnagiri,Tamil Nadu, India
            </span>

            <span>
              <Clock size={16} />
              Mon – Sat: 9:00 AM – 6:00 PM
            </span>

          </div>

          <div className="footer-newsletter">

            <h3>STAY IN THE GAME</h3>

            <p>
              Get updates on new drops, exclusive offers and gaming gear
              delivered straight to your inbox.
            </p>

            <a
              className="footer-newsletter-btn"
              href="mailto:uday@gameshop.com?subject=Game%20Shop%20Updates"
            >
              <Mail size={16} />
              SUBSCRIBE FOR UPDATES
              <ArrowUpRight size={16} />
            </a>

            <small>
              By contacting us, you agree to receive Game Shop updates.
            </small>

          </div>

        </div>

        {/* FOOTER BENEFITS */}

        <div className="footer-benefits">

          <div>
            <Truck size={20} />
            <span>
              <b>FAST DELIVERY</b>
              <small>Quick delivery across India</small>
            </span>
          </div>

          <div>
            <ShieldCheck size={20} />
            <span>
              <b>SECURE CHECKOUT</b>
              <small>Safe and secure shopping</small>
            </span>
          </div>

          <div>
            <RotateCcw size={20} />
            <span>
              <b>EASY RETURNS</b>
              <small>Simple return assistance</small>
            </span>
          </div>

          <div>
            <Headphones size={20} />
            <span>
              <b>PLAYER SUPPORT</b>
              <small>We're here to help</small>
            </span>
          </div>

        </div>

        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">
          <span>© 2026 GAME SHOP. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED FOR THE NEXT GENERATION.</span>
          <span>GG WP ✳</span>
        </div>

      </footer>

      {cart.length > 0 && (
        <div className="cart-toast">
          <ShoppingBag size={17} />

          <span>
            {cart.length} item{cart.length > 1 ? "s" : ""} in your cart
          </span>

          <button onClick={() => setCart([])}>
            Clear
          </button>
        </div>
      )}

    </div>
  );
}

export default App;