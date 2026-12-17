import React, { useState } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight, faArrowUpRightFromSquare, faBars, faBone, faBrain,
  faCheck, faChevronRight, faClock, faDumbbell, faHeartPulse,
  faLocationDot, faEnvelope, faPhone, faPersonWalking, faShieldHeart,
  faStar, faXmark, faHandHoldingMedical, faCalendarCheck, faQuoteLeft
} from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

const photos = {
  hero: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85',
  clinic: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85',
  exercise: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85',
  therapist: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85',
  therapist2: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85',
  therapist3: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85'
};

const services = [
  { icon: faBone, category: 'Recovery', title: 'Orthopedic Rehab', text: 'Personalized recovery plans for joint pain, injuries, and post-surgical rehabilitation.' },
  { icon: faPersonWalking, category: 'Performance', title: 'Sports Physiotherapy', text: 'Get back to the activities you love with targeted movement and strength training.' },
  { icon: faBrain, category: 'Recovery', title: 'Neuro Rehabilitation', text: 'Supportive therapy focused on balance, coordination, mobility, and independence.' },
  { icon: faHeartPulse, category: 'Pain relief', title: 'Pain Management', text: 'Evidence-informed techniques to ease discomfort and improve everyday movement.' },
  { icon: faDumbbell, category: 'Performance', title: 'Strength & Mobility', text: 'Build functional strength, flexibility, and confidence through guided exercise.' },
  { icon: faHandHoldingMedical, category: 'Recovery', title: 'Post-operative Care', text: 'A structured path to restore movement and function after surgery.' }
];

const team = [
  { name: 'Dr. Maya Sen', role: 'Senior Physiotherapist', image: photos.therapist, detail: 'Musculoskeletal & orthopedic care' },
  { name: 'Dr. Arjun Mehta', role: 'Sports Physiotherapist', image: photos.therapist2, detail: 'Sports injury & performance rehab' },
  { name: 'Dr. Riya Kapoor', role: 'Neuro Physiotherapist', image: photos.therapist3, detail: 'Neurological rehabilitation' }
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = () => setOpen(false);
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={close}><span className="brand-mark"><FontAwesomeIcon icon={faHeartPulse} /></span><span>vital<span className="brand-light">move</span><small>PHYSIOTHERAPY & REHAB</small></span></Link>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><FontAwesomeIcon icon={open ? faXmark : faBars} /></button>
      <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {[['Home','/'],['About Us','/about'],['Contact','/contact']].map(([label,path]) =>
          <NavLink key={path} to={path} onClick={close} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
        <Link to="/contact" className="button button-small" onClick={close}>Book a visit <FontAwesomeIcon icon={faArrowRight} /></Link>
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><FontAwesomeIcon icon={faHeartPulse} /></span><span>vital<span className="brand-light">move</span><small>PHYSIOTHERAPY & REHAB</small></span></Link><p>Helping you move better, feel stronger, and live with confidence.</p><div className="socials"><a href="https://www.instagram.com/" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram}/></a><a href="https://www.facebook.com/" aria-label="Facebook"><FontAwesomeIcon icon={faFacebookF}/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedinIn}/></a></div></div>
      <div><h4>Explore</h4><Link to="/">Home</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div>
      <div><h4>Our care</h4><a href="/#services">Physiotherapy</a><a href="/#services">Sports rehab</a><a href="/#services">Pain management</a></div>
      <div><h4>Get in touch</h4><p><FontAwesomeIcon icon={faLocationDot}/> 24 Wellness Avenue, Kolkata</p><p><FontAwesomeIcon icon={faPhone}/> +91 98765 43210</p><p><FontAwesomeIcon icon={faEnvelope}/> hello@vitalmove.example</p></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} VitalMove. All rights reserved.</span><span>Designed for better movement.</span></div>
  </footer>;
}

function SectionHeading({eyebrow, title, text, center=false}) {
  return <div className={center ? 'section-heading centered' : 'section-heading'}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function CTA() {
  return <section className="cta-section"><div className="container cta-inner"><div><span className="eyebrow light">YOUR NEXT CHAPTER STARTS HERE</span><h2>Ready to move<br/>with confidence?</h2><p>Let's create a recovery plan that fits your life.</p></div><Link to="/contact" className="button button-light">Book an appointment <FontAwesomeIcon icon={faArrowRight}/></Link></div></section>;
}

function Home() {
  const [activeService, setActiveService] = useState('All');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const serviceFilters = ['All', 'Pain relief', 'Recovery', 'Performance'];
  const testimonials = [
    { quote: 'The team made me feel heard, supported, and confident throughout my recovery. Every small step felt like a big win.', name: 'A happy patient', detail: 'Patient experience · Sample testimonial' },
    { quote: 'I finally understood my recovery plan and felt encouraged to keep moving at my own pace.', name: 'A returning patient', detail: 'Patient experience · Sample testimonial' },
    { quote: 'The guidance was clear, thoughtful, and focused on helping me return to the activities I enjoy.', name: 'An active patient', detail: 'Patient experience · Sample testimonial' }
  ];
  const visibleServices = activeService === 'All' ? services : services.filter(service => service.category === activeService);
  return <>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"/> CARE THAT MOVES WITH YOU</span><h1>Move better.<br/><em>Live</em> stronger.</h1><p>Personalized physiotherapy and rehabilitation to help you get back to what matters most.</p><div className="hero-actions"><Link to="/contact" className="button">Start your recovery <FontAwesomeIcon icon={faArrowRight}/></Link><Link to="/about" className="text-link">Discover our approach <FontAwesomeIcon icon={faArrowUpRightFromSquare}/></Link></div><div className="hero-proof"><div className="avatar-stack"><img src={photos.therapist} alt="Care team"/><img src={photos.therapist2} alt="Care team"/><img src={photos.therapist3} alt="Care team"/></div><div><div className="stars">★★★★★</div><span>Thoughtful care. Real progress.</span></div></div></div><div className="hero-visual"><img src={photos.hero} alt="Physiotherapist guiding a patient through rehabilitation"/><div className="floating-note"><span className="note-icon"><FontAwesomeIcon icon={faShieldHeart}/></span><div><strong>Care made personal</strong><small>Your goals, our focus.</small></div></div><div className="hero-shape"/></div></div></section>
    <section className="trust-strip"><div className="container trust-grid"><div><strong>01</strong><span>Personalized plans</span></div><div><strong>02</strong><span>Experienced care team</span></div><div><strong>03</strong><span>Progress you can feel</span></div><div><strong>04</strong><span>Support at every step</span></div></div></section>
    <section className="section" id="services"><div className="container"><SectionHeading eyebrow="HOW WE CAN HELP" title="Care designed around your recovery" text="From your first assessment to your strongest comeback, we're beside you at every step." center/><div className="service-filters" role="group" aria-label="Filter services">{serviceFilters.map(filter => <button key={filter} type="button" className={activeService === filter ? "filter-chip active" : "filter-chip"} aria-pressed={activeService === filter} onClick={() => setActiveService(filter)}>{filter}</button>)}</div><div className="service-grid">{visibleServices.map((s,i)=><article className="service-card" key={s.title}><span className="service-icon"><FontAwesomeIcon icon={s.icon}/></span><span className="service-number">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><Link to="/contact" className="card-link">Explore treatment <FontAwesomeIcon icon={faArrowRight}/></Link></article>)}</div></div></section>
    <section className="section soft-section"><div className="container split-layout"><div className="image-frame"><img src={photos.clinic} alt="Bright and welcoming rehabilitation clinic"/><div className="image-caption"><strong>A space to feel better</strong><span>Comfortable, calm, and focused on you.</span></div></div><div className="split-copy"><SectionHeading eyebrow="THE VITALMOVE DIFFERENCE" title="Your recovery is more than a treatment plan." text="It's a partnership. We take time to understand your goals, explain every step, and build a plan that works for your everyday life."/><ul className="check-list"><li><FontAwesomeIcon icon={faCheck}/> One-to-one attention and guidance</li><li><FontAwesomeIcon icon={faCheck}/> Clear goals and progress tracking</li><li><FontAwesomeIcon icon={faCheck}/> Practical exercises you can continue at home</li></ul><Link to="/about" className="button button-outline">Get to know us <FontAwesomeIcon icon={faArrowRight}/></Link></div></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="MEET YOUR CARE TEAM" title="People who put your progress first" text="A collaborative team committed to helping you move with greater ease and confidence." center/><div className="team-grid">{team.map(t=><article className="team-card" key={t.name}><img src={t.image} alt={t.name}/><div><h3>{t.name}</h3><span>{t.role}</span><p>{t.detail}</p></div></article>)}</div></div></section>
    <section className="testimonial-section"><div className="container testimonial-inner"><FontAwesomeIcon icon={faQuoteLeft} className="quote-icon"/><span className="eyebrow light">KIND WORDS</span><blockquote key={activeTestimonial}>“{testimonials[activeTestimonial].quote}”</blockquote><div className="testimonial-person"><strong>{testimonials[activeTestimonial].name}</strong><span>{testimonials[activeTestimonial].detail}</span></div><div className="testimonial-controls"><button type="button" aria-label="Previous testimonial" onClick={() => setActiveTestimonial((activeTestimonial + testimonials.length - 1) % testimonials.length)}>←</button><span>{activeTestimonial + 1} / {testimonials.length}</span><button type="button" aria-label="Next testimonial" onClick={() => setActiveTestimonial((activeTestimonial + 1) % testimonials.length)}>→</button></div><div className="testimonial-stars">★★★★★</div></div></section>
    <CTA/>
  </>;
}

function About() {
  return <>
    <section className="page-hero"><div className="container"><span className="eyebrow">A LITTLE ABOUT US</span><h1>Movement is personal.<br/><em>So is our care.</em></h1><p>We believe better movement can open the door to a fuller, more confident life.</p><div className="breadcrumbs"><Link to="/">Home</Link><FontAwesomeIcon icon={faChevronRight}/> About us</div></div></section>
    <section className="section"><div className="container split-layout about-intro"><div className="split-copy"><SectionHeading eyebrow="OUR STORY" title="A thoughtful approach to feeling your best" text="VitalMove is a physiotherapy and rehabilitation center built around one simple idea: care should begin with listening. We combine clinical thinking, guided movement, and genuine encouragement to help people work toward meaningful goals."/><p>Whether you're managing persistent discomfort, returning after an injury, or rebuilding strength after surgery, your plan should reflect you — your body, your routine, and what you want to get back to.</p></div><div className="about-photo"><img src={photos.exercise} alt="Guided therapeutic exercise"/></div></div></section>
    <section className="section soft-section"><div className="container"><SectionHeading eyebrow="WHAT GUIDES US" title="Our mission, vision & values" center/><div className="values-grid"><article><span className="value-icon"><FontAwesomeIcon icon={faHeartPulse}/></span><h3>Our mission</h3><p>To make quality rehabilitation feel accessible, personal, and empowering — one patient and one milestone at a time.</p></article><article><span className="value-icon"><FontAwesomeIcon icon={faPersonWalking}/></span><h3>Our vision</h3><p>A community where people feel confident in their movement and supported in taking charge of their wellbeing.</p></article><article><span className="value-icon"><FontAwesomeIcon icon={faShieldHeart}/></span><h3>Our values</h3><p>Compassion, collaboration, clarity, and a commitment to care that respects each person's journey.</p></article></div></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="OUR EXPERTISE" title="A complete approach to rehabilitation" text="We bring together assessment, hands-on guidance, and movement-based care." center/><div className="approach-grid">{[['Listen first','We understand your symptoms, routine, and personal goals.'],['Assess thoughtfully','We look at movement, strength, balance, and function.'],['Plan together','We agree on clear, realistic milestones for your recovery.'],['Progress with purpose','We adapt your plan as your confidence and ability grow.']].map((x,i)=><div className="approach-item" key={x[0]}><span>0{i+1}</span><div><h3>{x[0]}</h3><p>{x[1]}</p></div></div>)}</div></div></section>
    <section className="section soft-section"><div className="container"><SectionHeading eyebrow="THE PEOPLE BESIDE YOU" title="Meet the team" text="Our sample team profiles represent the collaborative care approach at VitalMove." center/><div className="team-grid">{team.map(t=><article className="team-card" key={t.name}><img src={t.image} alt={t.name}/><div><h3>{t.name}</h3><span>{t.role}</span><p>{t.detail}</p></div></article>)}</div><p className="disclaimer">Demo content: staff names and profiles are illustrative and must be replaced with verified clinic information.</p></div></section>
    <CTA/>
  </>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [website, setWebsite] = useState('');
  const update = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus('');
  };

  const submit = async e => {
    e.preventDefault();

    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^@ ]+@[^@ ]+[.][^@ ]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    const phoneDigits = form.phone.replace(/[^0-9]/g, '');
    if (!/^[+0-9() -]+$/.test(form.phone.trim()) || phoneDigits.length < 10 || phoneDigits.length > 15) next.phone = 'Enter a valid phone number (10–15 digits).';
    if (form.message.trim().length < 10) next.message = 'Please add a little more detail (at least 10 characters).';
    setErrors(next);

    if (Object.keys(next).length > 0) return;

    const formId = import.meta.env.VITE_FORMSPREE_FORM_ID;
    if (!formId) {
      setStatus('The enquiry form is not configured yet. Please try again later.');
      return;
    }

    // Ignore automated submissions caught by the hidden honeypot field.
    if (website.trim()) return;

    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim(),
          _subject: 'New VitalMove appointment enquiry'
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = result.errors?.map(error => error.message).filter(Boolean).join(' ') ||
          'We could not send your enquiry. Please try again in a moment.';
        throw new Error(message);
      }

      setStatus('Thank you! Your enquiry has been submitted successfully.');
      setForm({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    } catch (error) {
      setStatus(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return <>
    <section className="page-hero contact-hero"><div className="container"><span className="eyebrow">LET'S TALK ABOUT YOUR GOALS</span><h1>We're here to<br/><em>help you move.</em></h1><p>Have a question or want to discuss your next step? Send us a note.</p><div className="breadcrumbs"><Link to="/">Home</Link><FontAwesomeIcon icon={faChevronRight}/> Contact</div></div></section>
    <section className="section"><div className="container contact-layout"><div className="contact-info"><SectionHeading eyebrow="GET IN TOUCH" title="We'd love to hear from you" text="Reach out to ask a question or make an appointment enquiry. Our sample contact details are shown below."/><div className="contact-detail"><span><FontAwesomeIcon icon={faLocationDot}/></span><div><strong>Visit our center</strong><p>24 Wellness Avenue, Kolkata, West Bengal</p></div></div><div className="contact-detail"><span><FontAwesomeIcon icon={faPhone}/></span><div><strong>Give us a call</strong><p>+91 98765 43210</p></div></div><div className="contact-detail"><span><FontAwesomeIcon icon={faEnvelope}/></span><div><strong>Write to us</strong><p>hello@vitalmove.example</p></div></div><div className="contact-detail"><span><FontAwesomeIcon icon={faClock}/></span><div><strong>Opening hours</strong><p>Mon – Sat · 8:00 AM – 7:00 PM</p></div></div><p className="disclaimer">Demo contact information — replace with verified clinic details before publishing.</p></div>
      <form className="contact-form" onSubmit={submit} noValidate>
        <span className="eyebrow">APPOINTMENT ENQUIRY</span><h2>Tell us how we can help.</h2>
        <div className="form-row">
          <label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} required/>{errors.name && <small className="error">{errors.name}</small>}</label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} required/>{errors.email && <small className="error">{errors.email}</small>}</label>
        </div>
        <label>Phone number<input name="phone" type="tel" value={form.phone} onChange={update} placeholder="+91 98765 43210" autoComplete="tel" aria-invalid={!!errors.phone} required/>{errors.phone && <small className="error">{errors.phone}</small>}</label>
        <label>How can we help?<textarea name="message" rows="5" value={form.message} onChange={update} placeholder="Tell us a little about what you're looking for..." aria-invalid={!!errors.message} required/>{errors.message && <small className="error">{errors.message}</small>}</label>
        <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex="-1" autoComplete="off"/></label></div>
        <button className="button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Submit enquiry'} <FontAwesomeIcon icon={faArrowRight}/></button>
        {status && <p className={status.startsWith('Thank you') ? 'success-message' : 'error'} role="status" aria-live="polite">{status}</p>}
        <p className="form-note">Your details are used only to respond to this enquiry. Please do not include sensitive medical information.</p>
      </form></div></section>
    <section className="map-placeholder"><div className="container map-content"><span className="map-pin"><FontAwesomeIcon icon={faLocationDot}/></span><div><h3>Find your way to better movement</h3><p>24 Wellness Avenue, Kolkata · Sample address</p></div><a href="https://maps.google.com/?q=Kolkata" target="_blank" rel="noreferrer" className="text-link">Open map <FontAwesomeIcon icon={faArrowUpRightFromSquare}/></a></div></section>
    <CTA/>
  </>;
}

export default function App() {
  return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>;
}