"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X, Instagram, Linkedin, Facebook, Copy, Check } from "lucide-react";

const navItems = [
  { href:"/", label:"Home" },
  { href:"/services", label:"Services" },
  { href:"/about", label:"About us" },
  { href:"/technology", label:"Technology" },
  { href:"/contact", label:"Contact" }
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="topline"><div className="container topline-inner"><span>Thoughtful dentistry. Exceptional care.</span><span className="topline-right">Your smile, our priority <i /></span></div></div>
      <div className="container nav-shell">
        <Link href="/" className="brand" aria-label="Innovation Dental Clinic home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 5.5c-5.1-4.1-14.3-1.6-15.8 6.7-1.1 6.3 2.9 13.6 5.1 20.3 1 3.1 2.5 6.2 5.1 6.2 2.8 0 2.5-9.1 5.6-9.1s2.8 9.1 5.6 9.1c2.6 0 4.1-3.1 5.1-6.2 2.2-6.7 6.2-14 5.1-20.3C36.3 3.9 27.1 1.4 22 5.5Z" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M15 11.5c2.1-2.1 5.3-2.4 7-1.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span>
          <span className="brand-copy"><strong>Innovation</strong><small>Dental Clinic</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(item => <Link key={item.href} href={item.href} className={path === item.href ? "nav-link active" : "nav-link"}>{item.label}</Link>)}</nav>
        <div className="nav-actions"><Link href="/contact" className="button button-primary nav-book">Book appointment <ArrowUpRight size={15}/></Link><button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div>
      </div>
      {open && <div className="mobile-menu">{navItems.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={path === item.href ? "mobile-link active" : "mobile-link"}>{item.label}<ArrowUpRight size={17}/></Link>)}<Link href="/contact" onClick={() => setOpen(false)} className="button button-primary mobile-book">Book appointment <ArrowUpRight size={16}/></Link></div>}
    </header>
  );
}

export function SiteFooter() {
  const links = [{href:"/services",label:"Our services"},{href:"/about",label:"Meet the clinic"},{href:"/technology",label:"Modern technology"},{href:"/contact",label:"Get in touch"}];
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-intro">
          <Link href="/" className="brand footer-brand"><span className="brand-mark"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 5.5c-5.1-4.1-14.3-1.6-15.8 6.7-1.1 6.3 2.9 13.6 5.1 20.3 1 3.1 2.5 6.2 5.1 6.2 2.8 0 2.5-9.1 5.6-9.1s2.8 9.1 5.6 9.1c2.6 0 4.1-3.1 5.1-6.2 2.2-6.7 6.2-14 5.1-20.3C36.3 3.9 27.1 1.4 22 5.5Z" fill="none" stroke="currentColor" strokeWidth="2.3"/></svg></span><span className="brand-copy"><strong>Innovation</strong><small>Dental Clinic</small></span></Link>
          <p>Modern dentistry with a human touch. Here for healthier smiles, greater confidence, and care that feels different.</p>
          <div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a></div>
        </div>
        <div className="footer-column"><span className="footer-label">Explore</span>{links.map(x => <Link key={x.href} href={x.href}>{x.label}<ArrowUpRight size={13}/></Link>)}</div>
        <div className="footer-column"><span className="footer-label">Treatments</span><Link href="/services#general">General dentistry</Link><Link href="/services#cosmetic">Cosmetic dentistry</Link><Link href="/services#implants">Dental implants</Link><Link href="/services#orthodontics">Orthodontics</Link></div>
        <div className="footer-cta"><span className="footer-label">A brighter smile starts here</span><h3>Feel good about your next dental visit.</h3><Link href="/contact" className="footer-cta-link">Plan your visit <ArrowRight size={16}/></Link><div className="footer-location"><i/> New York, NY</div></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Innovation Dental Clinic. All rights reserved.</span><span>Care that makes you smile.</span><Link href="/contact">Appointment enquiries <ArrowUpRight size={13}/></Link></div>
    </footer>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useEffect(() => { window.scrollTo({top:0,left:0,behavior:"instant"}); }, [path]);
  return <AnimatePresence mode="wait" initial={false}><motion.main key={path} className="page-shell" initial={{opacity:0,y:12,filter:"blur(7px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-8,filter:"blur(5px)"}} transition={{duration:.42,ease:[.22,1,.36,1]}}>{children}</motion.main></AnimatePresence>;
}

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : {opacity:0,y:22,filter:"blur(8px)"}} whileInView={reduce ? undefined : {opacity:1,y:0,filter:"blur(0px)"}} viewport={{once:true,amount:.18}} transition={{duration:.72,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}

export function SectionHeading({ eyebrow, title, description, align = "left", light = false }: { eyebrow:string; title:React.ReactNode; description?:string; align?:"left"|"center"; light?:boolean }) {
  return <Reveal className={"section-heading " + (align === "center" ? "text-center " : "") + (light ? "section-heading-light" : "")}><span className="eyebrow"><i className="eyebrow-line"/> {eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</Reveal>;
}

export function AppointmentForm() {
  const [copied,setCopied] = useState(false);
  const [error,setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const values = ["APPOINTMENT REQUEST","Name: " + form.get("name"),"Email: " + form.get("email"),"Treatment: " + form.get("treatment"),"Preferred date: " + (form.get("date") || "Flexible"),"Notes: " + (form.get("message") || "None")];
    try { await navigator.clipboard.writeText(values.join("\n")); setCopied(true); }
    catch { setError("Clipboard access is unavailable in this browser. Please copy your details manually."); }
  }
  return <form className="appointment-form" onSubmit={submit}>
    <div className="form-row"><label>Full name<input name="name" placeholder="Your name" autoComplete="name" required/></label><label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required/></label></div>
    <div className="form-row"><label>I'm interested in<select name="treatment" defaultValue="" required><option value="" disabled>Select a treatment</option><option>General dentistry</option><option>Teeth cleaning</option><option>Teeth whitening</option><option>Dental implants</option><option>Orthodontics</option><option>Cosmetic dentistry</option><option>Not sure yet</option></select></label><label>Preferred date<input name="date" type="date"/></label></div>
    <label>Anything we should know?<textarea name="message" rows={4} placeholder="Share a little about what you need..."/></label>
    <button type="submit" className="button button-primary form-submit">{copied ? "Request details copied" : "Prepare appointment request"} {copied ? <Check size={17}/> : <Copy size={16}/>}</button>
    <p className={error ? "form-note form-error" : "form-note"}>{error || (copied ? "Your request details are copied. Share them with the clinic to confirm availability." : "This prepares your request on this device. It does not submit or confirm an appointment.")}</p>
  </form>;
}