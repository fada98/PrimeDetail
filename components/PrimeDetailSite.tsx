"use client";
/* eslint-disable @next/next/no-img-element -- Vinext's next/image shim triggers an invalid hook call during client hydration; sized native images keep this Cloudflare build stable. */

import { FormEvent, useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { faqs, packages, services, testimonials } from "./data";

const nav = ["Services", "Results", "Process", "Pricing", "About", "Contact"];
const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="PrimeDetail home">
      <span className="logo-mark">P</span>
      <span>PRIME<span>DETAIL</span></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="nav-wrap">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
        </nav>
        <a className="button button-small desktop-cta" href="#contact">Book detailing <ArrowRight size={15} /></a>
        <button type="button" className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-navigation" className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} aria-label="Mobile navigation">
            {nav.map((item, index) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}><span>0{index + 1}</span>{item}</a>)}
            <a className="button" href="#contact" onClick={() => setOpen(false)}>Book detailing <ArrowRight size={17} /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={fade} initial={reduce ? "visible" : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid page-shell">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Eyebrow>Premium car detailing · Gdańsk</Eyebrow>
          <h1>Your car deserves<br />more than <em>a wash.</em></h1>
          <p className="hero-lead">Restore, protect and refine your vehicle with measured paint correction, ceramic protection and meticulous detailing.</p>
          <div className="hero-actions">
            <a className="button" href="#contact">Book your detail <ArrowRight size={18} /></a>
            <a className="text-link" href="#services">Explore services <ArrowDownRight size={18} /></a>
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <img src="/images/hero.jpg" alt="Black premium car under precision detailing lights" width="1800" height="1042" fetchPriority="high" decoding="async" />
          <div className="hero-shade" />
          <div className="visual-tag"><Sparkles size={16} /><span>Paint perfection<br /><b>under inspection</b></span></div>
          <div className="hero-index">01 <span>/</span> GD</div>
        </motion.div>
        <div className="hero-proof">
          <div><strong>4.9<span>/5</span></strong><p>Customer rating</p></div>
          <div><strong>500<span>+</span></strong><p>Cars detailed</p></div>
        </div>
      </div>
      <a href="#services" className="scroll-cue" aria-label="Scroll to services"><span>Scroll to discover</span><i /></a>
    </section>
  );
}

function Stats() {
  const stats = [["500+", "Cars detailed"], ["5 years", "Hands-on experience"], ["Premium", "Products only"], ["4.9/5", "Customer rating"]];
  return <section className="stats"><div className="page-shell stats-row">{stats.map(([value, label], i) => <div className="stat" key={label}><span>0{i + 1}</span><strong>{value}</strong><p>{label}</p></div>)}</div></section>;
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="page-shell">
        <Reveal className="section-head split-head"><div><Eyebrow>Precision care</Eyebrow><h2>Everything your car needs.<br /><em>Nothing it doesn’t.</em></h2></div><p>Every treatment begins with a condition assessment. We recommend only the work that will make a visible, lasting difference.</p></Reveal>
        <div className="service-layout">
          <Reveal className="service-feature">
            <img src={services[0].image} alt="Ceramic protected sports car paint reflecting studio lights" width={services[0].imageWidth} height={services[0].imageHeight} loading="lazy" decoding="async" />
            <div className="service-overlay" />
            <span className="service-number">{services[0].number}</span>
            <div className="service-content"><p>Signature treatment</p><h3>{services[0].title}</h3><span>{services[0].description}</span><div><b>From {services[0].price}</b><a href="#contact" aria-label="Ask about ceramic coating"><ArrowRight /></a></div></div>
          </Reveal>
          <div className="service-list">
            {services.slice(1).map((service) => (
              <Reveal className="service-row" key={service.id}>
                <div className="service-thumb"><img src={service.image} alt={`${service.title} process`} width={service.imageWidth} height={service.imageHeight} loading="lazy" decoding="async" /><span>{service.number}</span></div>
                <div><h3>{service.title}</h3><p>{service.description}</p><b>From {service.price}</b></div>
                <a href="#contact" aria-label={`Ask about ${service.title}`}><ArrowRight /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type Result = { car: string; service: string; description: string; before: string; after: string; beforeHeight: number; afterHeight: number };
const resultItems: Result[] = [
  { car: "Black performance sedan", service: "Two-stage paint correction", description: "Fine wash marring removed and deep gloss restored under inspection lights.", before: "/images/result-paint-before.jpg", after: "/images/result-paint-after.jpg", beforeHeight: 1024, afterHeight: 1024 },
  { car: "Premium tan leather cabin", service: "Interior deep clean", description: "Everyday stains, dust and wear carefully lifted without an artificial shine.", before: "/images/result-interior-before.jpg", after: "/images/result-interior-after.jpg", beforeHeight: 1024, afterHeight: 1024 },
  { car: "Performance alloy wheel", service: "Wheel decontamination", description: "Brake dust and road film removed from the face, barrel and tire surround.", before: "/images/result-wheel-before.jpg", after: "/images/result-wheel-after.jpg", beforeHeight: 1024, afterHeight: 1024 },
];

function Comparison({ result }: { result: Result }) {
  const [position, setPosition] = useState(58);
  const updateFromPointer = (clientX: number, element: HTMLInputElement) => {
    const bounds = element.getBoundingClientRect();
    setPosition(Math.round(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100))));
  };
  return (
    <article className="result-card">
      <div className="compare">
        <img src={result.before} alt={`${result.car} before detailing`} width="1536" height={result.beforeHeight} loading="lazy" decoding="async" />
        <div className="after-image" style={{ clipPath: `inset(0 0 0 ${position}%)` }}><img src={result.after} alt={`${result.car} after detailing`} width="1536" height={result.afterHeight} loading="lazy" decoding="async" /></div>
        <span className="compare-label before-label">Before</span><span className="compare-label after-label">After</span>
        <div className="compare-line" style={{ left: `${position}%` }}><span>↔</span></div>
        <input
          aria-label={`Before and after comparison for ${result.car}`}
          type="range"
          min="0"
          max="100"
          value={position}
          onInput={(e) => setPosition(Number(e.currentTarget.value))}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromPointer(e.clientX, e.currentTarget);
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) updateFromPointer(e.clientX, e.currentTarget);
          }}
          onMouseDown={(e) => updateFromPointer(e.clientX, e.currentTarget)}
          onMouseMove={(e) => {
            if (e.buttons === 1) updateFromPointer(e.clientX, e.currentTarget);
          }}
          onTouchStart={(e) => updateFromPointer(e.touches[0].clientX, e.currentTarget)}
          onTouchMove={(e) => updateFromPointer(e.touches[0].clientX, e.currentTarget)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setPosition((value) => Math.max(0, value - 1)); }
            if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setPosition((value) => Math.min(100, value + 1)); }
            if (e.key === "Home") { e.preventDefault(); setPosition(0); }
            if (e.key === "End") { e.preventDefault(); setPosition(100); }
          }}
        />
      </div>
      <div className="result-copy"><div><p>{result.service}</p><h3>{result.car}</h3></div><span>{result.description}</span></div>
    </article>
  );
}

function Results() {
  return (
    <section className="section results" id="results"><div className="page-shell">
      <Reveal className="section-head result-head"><div><Eyebrow>Selected transformations</Eyebrow><h2>Results you can <em>see.</em></h2></div><p>Slide the divider to reveal the finish. No filters, no shortcuts—just careful preparation and exacting work.</p></Reveal>
      <div className="results-grid">{resultItems.map((r) => <Reveal key={r.car}><Comparison result={r} /></Reveal>)}</div>
    </div></section>
  );
}

function Process() {
  const steps = [["Choose your service", "Select the treatment your car needs."], ["Book your visit", "Choose a convenient date and leave your details."], ["We transform your car", "Our specialists perform the selected treatment."], ["Drive away protected", "Pick up a cleaner, protected, better-looking vehicle."]];
  return (
    <section className="section process" id="process"><div className="page-shell process-grid">
      <Reveal className="process-intro"><Eyebrow>How it works</Eyebrow><h2>Premium results.<br /><em>Simple process.</em></h2><p>Clear recommendations, honest timing and a proper handover—without the usual uncertainty.</p><a className="text-link" href="#contact">Start with a consultation <ArrowRight size={18} /></a></Reveal>
      <div className="timeline">{steps.map(([title, copy], i) => <Reveal className="timeline-step" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{copy}</p></div>{i < steps.length - 1 && <i />}</Reveal>)}</div>
    </div></section>
  );
}

function Pricing() {
  return (
    <section className="section pricing" id="pricing"><div className="page-shell">
      <Reveal className="section-head pricing-head"><div><Eyebrow>Packages</Eyebrow><h2>Choose the right care<br />for <em>your car.</em></h2></div><p>Transparent starting prices. We confirm the final scope after inspecting your vehicle’s size and condition.</p></Reveal>
      <div className="pricing-grid">{packages.map((pack, i) => <Reveal className={`price-panel ${pack.popular ? "featured-price" : ""}`} key={pack.name}>
        <div className="price-top"><span>0{i + 1}</span>{pack.popular && <b>Most popular</b>}</div><p>{pack.note}</p><h3>{pack.name}</h3><div className="price"><span>From</span><strong>{pack.price}</strong></div>
        <ul>{pack.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul>
        <a className={pack.popular ? "button" : "outline-button"} href="#contact">Choose {pack.name.split(" ")[0]} <ArrowRight size={17} /></a>
      </Reveal>)}</div>
    </div></section>
  );
}

function About() {
  return (
    <section className="section about" id="about"><div className="page-shell about-grid">
      <Reveal className="about-image"><img src="/images/paint-correction.jpg" alt="Detailing specialist polishing a premium vehicle" width="1536" height="1024" loading="lazy" decoding="async" /><div><ShieldCheck /><span>Professional process<br /><b>Measured at every step</b></span></div></Reveal>
      <Reveal className="about-copy"><Eyebrow>The studio</Eyebrow><h2>Obsessed with<br /><em>the details.</em></h2><p className="large-copy">PrimeDetail was created for drivers who care about how their car looks—and how well it is protected.</p><p>We combine professional equipment, premium detailing products and a meticulous process to deliver consistent results, whether the car is a weekend classic or your daily drive.</p><blockquote>“No shortcuts. No rushed jobs.<br />Every car gets the time it deserves.”</blockquote><div className="signature"><span>PD</span><p>PrimeDetail Studio<br /><b>Gdańsk, Poland</b></p></div></Reveal>
    </div></section>
  );
}

function Testimonials() {
  return (
    <section className="section testimonials"><div className="page-shell"><Reveal className="testimonial-head"><Eyebrow>Client notes</Eyebrow><h2>Trusted by car <em>enthusiasts.</em></h2></Reveal>
      <div className="testimonial-grid">{testimonials.map((item, i) => <Reveal className="quote" key={item.name}><span className="quote-mark">“</span><p>{item.quote}</p><div><span>0{i + 1}</span><b>{item.name}<small>{item.car}</small></b></div></Reveal>)}</div>
    </div></section>
  );
}

type FormErrors = Partial<Record<"name" | "phone" | "email" | "car" | "service" | "date", string>>;
function BookingForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const id = useId();
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next: FormErrors = {};
    const fields = ["name", "phone", "email", "car", "service", "date"] as const;
    fields.forEach((field) => { if (!String(form.get(field) || "").trim()) next[field] = "Please complete this field."; });
    if (form.get("email") && !/^\S+@\S+\.\S+$/.test(String(form.get("email")))) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 900);
  };
  if (success) return <motion.div className="success" role="status" aria-live="polite" initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }}><span><Check /></span><Eyebrow>Request received</Eyebrow><h3>Thank you. We’ll be in touch.</h3><p>We’ll call you shortly to confirm the car’s condition, the service scope and a convenient time.</p><button type="button" className="text-link" onClick={() => setSuccess(false)}>Send another request <ArrowRight size={17} /></button></motion.div>;
  const field = (name: keyof FormErrors, label: string, type = "text", placeholder = "") => <label htmlFor={`${id}-${name}`}><span>{label}</span><input id={`${id}-${name}`} name={name} type={type} placeholder={placeholder} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${id}-${name}-error` : undefined} />{errors[name] && <small id={`${id}-${name}-error`}>{errors[name]}</small>}</label>;
  return <form onSubmit={handleSubmit} noValidate>
    <div className="form-grid">{field("name", "Full name", "text", "Jan Kowalski")}{field("phone", "Phone number", "tel", "+48 000 000 000")}{field("email", "Email", "email", "hello@example.com")}{field("car", "Car make and model", "text", "e.g. BMW M4")}
      <label htmlFor={`${id}-service`}><span>Select service</span><select id={`${id}-service`} name="service" defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? `${id}-service-error` : undefined}><option value="" disabled>Choose a service</option>{services.map(s => <option key={s.id}>{s.title}</option>)}<option>Not sure — advise me</option></select>{errors.service && <small id={`${id}-service-error`}>{errors.service}</small>}</label>
      {field("date", "Preferred date", "date")}
      <label className="full-field" htmlFor={`${id}-message`}><span>Message <i>Optional</i></span><textarea id={`${id}-message`} name="message" rows={4} placeholder="Tell us about your car and what you would like to improve." /></label>
    </div>
    <div className="form-submit"><button type="submit" className="button" disabled={loading} aria-busy={loading}>{loading ? "Sending request…" : "Request appointment"}<ArrowRight size={18} /></button><p>By sending this form, you agree to be contacted about your request.</p></div>
  </form>;
}

function Contact() {
  return (
    <section className="section contact" id="contact"><div className="page-shell contact-grid">
      <Reveal className="contact-info"><Eyebrow>Book your visit</Eyebrow><h2>Let’s bring your car<br />back to <em>its best.</em></h2><p>Tell us what you drive and what you’d like to improve. We’ll recommend the right treatment and confirm an exact quote.</p>
        <div className="contact-details"><a href="tel:+48581234567"><Phone /><span>Call the studio<b>+48 58 123 45 67</b></span></a><a href="mailto:studio@primedetail.pl"><Mail /><span>Email us<b>studio@primedetail.pl</b></span></a><div><MapPin /><span>Visit us<b>Gdańsk, Poland</b></span></div></div>
        <div className="hours"><span>Opening hours</span><p>Mon – Fri <b>8:00 – 18:00</b></p><p>Saturday <b>9:00 – 15:00</b></p><p>Sunday <b>Closed</b></p></div>
      </Reveal>
      <Reveal className="booking-wrap"><BookingForm /></Reveal>
    </div></section>
  );
}

function FAQ() {
  const [active, setActive] = useState<number | null>(0);
  const faqId = useId();
  return <section className="section faq" id="faq"><div className="page-shell faq-grid"><Reveal><Eyebrow>Good to know</Eyebrow><h2>Questions before<br /><em>you book.</em></h2><p>Still unsure which treatment is right? Send us a photo and we’ll point you in the right direction.</p><a className="text-link" href="mailto:studio@primedetail.pl">Ask a different question <ArrowRight size={17} /></a></Reveal>
    <div className="accordion">{faqs.map((item, i) => <div className={`faq-item ${active === i ? "open" : ""}`} key={item.q}><h3><button type="button" onClick={() => setActive(active === i ? null : i)} aria-expanded={active === i} aria-controls={`${faqId}-panel-${i}`} id={`${faqId}-button-${i}`}><span>0{i + 1}</span>{item.q}<ChevronDown /></button></h3><AnimatePresence initial={false}>{active === i && <motion.div id={`${faqId}-panel-${i}`} role="region" aria-labelledby={`${faqId}-button-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .3 }}><p>{item.a}</p></motion.div>}</AnimatePresence></div>)}</div>
  </div></section>;
}

function Footer() {
  return <footer><div className="page-shell"><div className="footer-top"><div><Logo /><p>Premium paint correction, ceramic protection and detailing for drivers who notice the difference.</p><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><span>ig</span></a><a href="https://facebook.com" aria-label="Facebook"><span>f</span></a></div></div><div className="footer-links"><div><span>Navigate</span>{nav.map(n => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div><div><span>Services</span>{services.map(s => <a key={s.id} href="#services">{s.title}</a>)}</div><div><span>Contact</span><a href="tel:+48581234567">+48 58 123 45 67</a><a href="mailto:studio@primedetail.pl">studio@primedetail.pl</a><p>Gdańsk, Poland</p></div></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} PrimeDetail. All rights reserved.</p><div><a href="/privacy">Privacy Policy</a><a href="/terms">Terms</a></div><a href="#top">Back to top ↑</a></div></div></footer>;
}

export function PrimeDetailSite() {
  return <><Header /><main><Hero /><Stats /><Services /><Results /><Process /><Pricing /><About /><Testimonials /><Contact /><FAQ /></main><Footer /></>;
}
