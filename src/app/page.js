"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Aperture,
  ArrowRight,
  Camera,
  Check,
  Clapperboard,
  Mail,
  Mic2,
  PenLine,
  Share2,
  Sparkles,
  Users,
  Video,
  Music,
  Palette,
  User,
  AtSign,
  Wand2
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

const fields = ["Cinematographer", "Photographer", "Graphics Designer", "Model", "Actor", "Skit Maker", "Spoken Word Artist", "Musician", "Brand Influencer"];

const roles = [
  { title: "Cinematographers", icon: Clapperboard, text: "For directors of light and movement who frame the world with intention and craft." },
  { title: "Photographers", icon: Camera, text: "For image-makers shaping memory, identity and visual culture one frame at a time." },
  { title: "Graphics Designers", icon: Palette, text: "For visual thinkers who translate ideas into bold, unforgettable design language." },
  { title: "Models", icon: User, text: "For faces and bodies that tell stories, sell dreams and carry culture forward." },
  { title: "Actors", icon: Mic2, text: "For performers looking for rooms, collaborators and stories that sharpen their presence." },
  { title: "Skit Makers", icon: Video, text: "For comedic creators turning everyday moments into viral gold and cultural moments." },
  { title: "Spoken Word Artists", icon: PenLine, text: "For voices that carry truth, rhythm and emotion straight to the heart." },
  { title: "Musicians", icon: Music, text: "For sonic architects building soundscapes that move people and define eras." },
  { title: "Brand Influencers", icon: Share2, text: "For digital voices ready to turn visibility into community, craft and lasting value." }
];

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.2 } }
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const watermarkY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const [form, setForm] = useState({ fullName: "", email: "", instagram: "", field: fields[0] });
  const [phase, setPhase] = useState("form");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [whatsapp, setWhatsapp] = useState("");

  const year = useMemo(() => new Date().getFullYear(), []);

  async function submitRegistration(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setDemoCode("");
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setPhase("otp");
      setDemoCode(data.demoCode || "");
      setMessage("A one-time code has been sent to your Gmail.");
    } catch (error) {
      setMessage(error.message || "Registration could not be completed.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyCode(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: form.email, code })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setWhatsapp(data.whatsapp);
      setPhase("success");
      window.history.replaceState(null, "", "#welcome");
    } catch (error) {
      setMessage(error.message || "Verification could not be completed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      {/* Loading Screen */}
      <motion.div className="loader" initial={{ y: 0 }} animate={{ y: "-100%" }} transition={{ delay: 1.2, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}>
        <Image className="logo-transparent" src="/nexwave-logo-new.png" alt="Nexwave logo" width={320} height={320} priority />
        <p>Create. Connect. Elevate.</p>
      </motion.div>

      {/* Navigation */}
      <nav className="nav">
        <a href="#top" className="brand-mark" aria-label="Nexwave home">
          <Image className="logo-transparent" src="/nexwave-logo-new.png" alt="" width={44} height={44} priority />
          <span>NEXWAVE</span>
        </a>
        <div className="nav-links" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#community">Community</a>
          <a href="#join">Join</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="top">
        {/* Logo Watermark - massive, low opacity, background element */}
        <motion.div className="hero-watermark" style={{ y: watermarkY }}>
          <Image className="logo-transparent" src="/nexwave-logo-new.png" alt="" width={1400} height={1400} priority />
        </motion.div>

        {/* Ambient Glow Effects */}
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-media" aria-hidden="true">
          <div className="film-strip" />
          <div className="light-leak" />
        </div>

        <motion.div className="hero-content" initial="hidden" animate="show" variants={reveal}>
          <Image className="hero-logo logo-transparent" src="/nexwave-logo-new.png" alt="NEXWAVE logo" width={280} height={280} priority />
          <p className="eyebrow">Create. Connect. Elevate.</p>
          <h1>NEXWAVE</h1>
          <h2>The next generation of creatives.</h2>
          <p className="hero-copy">
            Nexwave is a futuristic creative collective built for cinematographers, photographers, designers, actors, musicians, 
            influencers and visionaries who are ready to shape the future of African creativity.
          </p>
          <a className="gradient-btn" href="#join">
            Join The First Wave <ArrowRight size={18} />
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="about section" id="about">
        <motion.div className="section-kicker" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={reveal}>
          <span>Why it exists</span>
          <h2>Talent should not have to survive in isolation.</h2>
        </motion.div>
        <motion.div className="story-grid" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
          <p>
            Nexwave was created from a simple truth: across Africa, brilliant creatives are building alone. They are
            learning alone, struggling alone, creating without access, and sometimes disappearing before the right room
            ever discovers them.
          </p>
          <p>
            This is not a school or a traditional media company. Nexwave is a living culture for people with hunger,
            taste and vision. A place to be seen by peers who understand the ambition, the uncertainty and the work it
            takes to become undeniable.
          </p>
        </motion.div>
      </section>

      {/* Roles Section */}
      <section className="roles section" id="for">
        <div className="section-heading">
          <span>Who it is for</span>
          <h2>Different crafts. One wave.</h2>
        </div>
        <div className="role-grid">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <motion.article
                className="role-card"
                key={role.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.06, duration: 0.7 }}
              >
                <Icon size={26} />
                <h3>{role.title}</h3>
                <p>{role.text}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Community Section */}
      <section className="community section" id="community">
        <motion.div className="community-copy" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
          <span>Online first. Real always.</span>
          <h2>A creative movement that keeps people close to the work and closer to each other.</h2>
          <p>
            Members connect online, trade ideas, discover collaborators, attend meetups, share opportunities and evolve
            in public with people who are moving in the same direction. Nexwave is designed to keep the spark alive
            between the post, the set, the edit, the shoot and the next version of you.
          </p>
        </motion.div>
        <div className="community-panel">
          <Image src="/nexwave-logo-new.png" alt="" width={420} height={420} />
          <div>
            <Users size={32} />
            <p>Network sessions</p>
            <p>Creator meetups</p>
            <p>Digital visibility</p>
            <p>Collaborative projects</p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision section" id="vision">
        <div className="marquee" aria-hidden="true">
          <span>NEXWAVE / THE FIRST WAVE / AFRICAN CREATIVE FUTURES / </span>
          <span>NEXWAVE / THE FIRST WAVE / AFRICAN CREATIVE FUTURES / </span>
        </div>
        <motion.div className="vision-inner" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={reveal}>
          <Aperture size={34} />
          <h2>Building one of the leading creative ecosystems for emerging African talent.</h2>
          <p>
            The long-term vision is bigger than an online group. Nexwave can become a respected creative institution:
            talent discovery, workshops, productions, creative houses, brand partnerships, short films and experiences
            that carry African creativity toward a global audience.
          </p>
        </motion.div>
      </section>

      {/* Join Section */}
      <section className="join section" id="join">
        <div className="join-copy">
          <span>Join the first wave</span>
          <h2>Your room is forming.</h2>
          <p>
            Register with your Gmail, verify your code, and step into the first Nexwave community space.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {phase === "form" && (
            <motion.form className="join-form" key="form" onSubmit={submitRegistration} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }}>
              <label>
                Full name
                <input value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} placeholder="Your full name" required />
              </label>
              <label>
                Gmail address
                <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@gmail.com" required />
              </label>
              <label>
                Instagram username
                <input value={form.instagram} onChange={(event) => setForm({ ...form, instagram: event.target.value })} placeholder="@yourhandle" required />
              </label>
              <label>
                Creative field
                <select value={form.field} onChange={(event) => setForm({ ...form, field: event.target.value })}>
                  {fields.map((field) => (
                    <option key={field}>{field}</option>
                  ))}
                </select>
              </label>
              <button className="gradient-btn form-button" disabled={loading}>
                {loading ? "Sending code..." : "Send Verification Code"} <Mail size={18} />
              </button>
              {message && <p className="form-note">{message}</p>}
            </motion.form>
          )}

          {phase === "otp" && (
            <motion.form className="join-form otp-form" key="otp" onSubmit={verifyCode} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }}>
              <h3>Enter your one-time code</h3>
              <p>We sent a 6-digit code to {form.email}.</p>
              <input className="otp-input" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" inputMode="numeric" required />
              <button className="gradient-btn form-button" disabled={loading || code.length !== 6}>
                {loading ? "Verifying..." : "Verify and Enter"} <Check size={18} />
              </button>
              {demoCode && <p className="form-note">Local demo code: {demoCode}</p>}
              {message && <p className="form-note">{message}</p>}
            </motion.form>
          )}

          {phase === "success" && (
            <motion.div className="success-screen" id="welcome" key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <Image src="/nexwave-logo-new.png" alt="NEXWAVE logo" width={200} height={200} />
              <h2>Welcome to Nexwave - The First Wave starts here.</h2>
              <p>A welcome email has been sent to you. The community link is now open.</p>
              <a className="gradient-btn" href={whatsapp} target="_blank" rel="noreferrer">
                Enter WhatsApp Group <ArrowRight size={18} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Social Banner */}
      <section className="social-banner">
        <Image src="/nexwave-logo-new.png" alt="" width={120} height={120} />
        <div>
          <p>NEXWAVE</p>
          <span>The next generation of creatives.</span>
        </div>
        <Share2 size={24} />
      </section>

      {/* Footer */}
      <footer>
        <Image src="/nexwave-logo-new.png" alt="NEXWAVE logo" width={60} height={60} />
        <p>NEXWAVE {year}. Create. Connect. Elevate.</p>
        <div className="social-links">
          <a href="https://www.facebook.com/share/1Eji8B4VQX/" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="https://www.instagram.com/nexwave_gen?igsh=MWF5Y3JsMW95Z2k0aQ==" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          <a href="https://x.com/nexwavegen" target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://www.tiktok.com/@nexwave52?_r=1&_t=ZS-97I9Dt0tqGm" target="_blank" rel="noreferrer" aria-label="TikTok">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
          </a>
        </div>
        <a href="/api/admin/export?token=change-this-token">Admin export</a>
      </footer>
    </main>
  );
}
