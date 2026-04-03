"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

/* ───────── ANIMATION HELPERS ───────── */
function FadeUp({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ───────── DATA ───────── */
const programs = [
  { title: "STRENGTH & CONDITIONING", desc: "Build raw power with Olympic lifts, deadlifts, and progressive overload programs designed by certified coaches.", icon: "🏋️", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80" },
  { title: "HIIT & CARDIO BLAST", desc: "Torch fat and boost endurance with high-intensity interval circuits that keep your heart rate maxed.", icon: "🔥", img: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&q=80" },
  { title: "BODYBUILDING", desc: "Sculpt your physique with hypertrophy-focused splits, progressive training, and expert form coaching.", icon: "💪", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80" },
  { title: "FUNCTIONAL FITNESS", desc: "Move better in everyday life. Mobility, balance, and core work to build an injury-proof body.", icon: "⚡", img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80" },
  { title: "BOXING & MMA", desc: "Develop discipline, speed, and power with combat-style training sessions led by pro fighters.", icon: "🥊", img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&q=80" },
  { title: "PERSONAL TRAINING", desc: "1-on-1 sessions tailored to your goals. Your coach, your plan, your results — guaranteed.", icon: "🎯", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80" },
];

const plans = [
  { name: "DAY PASS", price: "50", period: "/ day", features: ["Full gym access", "Locker & towel", "1 group class"], highlight: false },
  { name: "MONTHLY", price: "399", period: "/ month", features: ["Unlimited gym access", "All group classes", "Locker & towel", "1 PT session/month", "Nutrition guide"], highlight: true },
  { name: "6 MONTHS", price: "1,899", period: "/ 6 months", features: ["Everything in Monthly", "6 PT sessions included", "Body composition analysis", "Priority booking", "Guest pass x2"], highlight: false },
  { name: "ANNUAL", price: "2,999", period: "/ year", features: ["Everything in 6 Months", "12 PT sessions included", "Free merchandise kit", "Premium locker", "Unlimited guest passes"], highlight: false },
];

const trainers = [
  { name: "Marcus Cole", role: "Head Coach — Strength & Conditioning", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80", cert: "NSCA-CSCS • 12 years" },
  { name: "Sara Al-Rashid", role: "HIIT & Cardio Specialist", img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80", cert: "ACE Certified • 8 years" },
  { name: "Viktor Petrov", role: "Boxing & MMA Coach", img: "https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=400&q=80", cert: "Pro MMA Fighter • 15 years" },
  { name: "Priya Sharma", role: "Functional Fitness & Mobility", img: "https://images.unsplash.com/photo-1609899517237-354d2a36d8da?w=400&q=80", cert: "NASM-CPT • 6 years" },
];

const testimonials = [
  { name: "Ahmed K.", text: "Lost 18kg in 4 months. The trainers here don't just motivate — they plan everything. Best gym I've been to in Dubai.", rating: 5 },
  { name: "Elena R.", text: "Coming from a chain gym, this place is on another level. The equipment, the coaching, the vibe. Worth every dirham.", rating: 5 },
  { name: "James T.", text: "The boxing classes alone are worth the membership. Viktor pushes you but knows your limits. Real professional.", rating: 5 },
  { name: "Fatima M.", text: "Finally a gym where women feel welcome and challenged. Priya's functional sessions changed my posture completely.", rating: 5 },
  { name: "David L.", text: "I've been training for 10 years. This is the first gym where I actually see new results. The programming is legit.", rating: 5 },
  { name: "Nour S.", text: "Signed up for 6 months. Two weeks in and I know I'll go annual. The community here is unreal.", rating: 5 },
];

/* ───────── MAIN PAGE ───────── */
export default function Home() {
  const [formSent, setFormSent] = useState(false);

  return (
    <main className="overflow-hidden">
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
          <a href="#" className="font-heading text-2xl sm:text-3xl font-bold tracking-wider">
            APEX<span className="text-gradient"> FITNESS</span>
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium tracking-wide uppercase">
            <a href="#programs" className="hover:text-[#E63946] transition">Programs</a>
            <a href="#pricing" className="hover:text-[#E63946] transition">Pricing</a>
            <a href="#trainers" className="hover:text-[#E63946] transition">Trainers</a>
            <a href="#testimonials" className="hover:text-[#E63946] transition">Reviews</a>
            <a href="#contact" className="gradient-red px-5 py-2 rounded font-bold hover:opacity-90 transition">JOIN NOW</a>
          </div>
          <a href="#contact" className="md:hidden gradient-red px-4 py-2 rounded text-sm font-bold">JOIN</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Apex Fitness Dubai gym"
          fill
          className="object-cover"
          priority
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#E63946] font-heading text-lg sm:text-xl tracking-[0.3em] uppercase mb-4"
          >
            Al Mina, Dubai
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-heading text-5xl sm:text-7xl lg:text-8xl font-bold uppercase leading-[0.95] mb-6"
          >
            YOUR BODY.<br />
            <span className="text-gradient">YOUR RULES.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8"
          >
            Premium strength training, elite coaches, and a community that pushes limits. No excuses. Just results.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="#pricing" className="gradient-red px-8 py-4 rounded font-heading text-lg font-bold uppercase tracking-wider hover:opacity-90 transition">
              View Memberships
            </a>
            <a href="#programs" className="border-2 border-white/30 px-8 py-4 rounded font-heading text-lg font-bold uppercase tracking-wider hover:border-white transition">
              Explore Programs
            </a>
          </motion.div>
        </div>
        {/* scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-[#0A0A0A] border-y border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 py-10 px-4">
          {[
            { num: "500+", label: "Members" },
            { num: "12+", label: "Expert Trainers" },
            { num: "5AM–1AM", label: "Open Daily" },
            { num: "4.8★", label: "Google Rating" },
          ].map((s, i) => (
            <FadeUp key={i} delay={i * 0.1} className="text-center">
              <p className="font-heading text-3xl sm:text-4xl font-bold text-gradient">{s.num}</p>
              <p className="text-gray-400 text-sm uppercase tracking-wider mt-1">{s.label}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" className="section-padding max-w-7xl mx-auto">
        <FadeUp className="text-center mb-14">
          <p className="text-[#E63946] font-heading tracking-[0.3em] uppercase text-sm mb-2">What We Offer</p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase">Programs & Classes</h2>
        </FadeUp>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <div className="group relative bg-[#111] rounded-xl overflow-hidden border border-white/5 hover:border-[#E63946]/40 transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <Image src={p.img} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
                  <span className="absolute top-4 left-4 text-3xl">{p.icon}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold uppercase mb-2">{p.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="section-padding bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-14">
            <p className="text-[#E63946] font-heading tracking-[0.3em] uppercase text-sm mb-2">Transparent Pricing</p>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase">Membership Plans</h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">No hidden fees. No contracts you can&apos;t cancel. Pick a plan, show up, and let&apos;s work.</p>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((p, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className={`relative rounded-xl p-6 border transition-all duration-300 h-full flex flex-col ${
                  p.highlight
                    ? "bg-gradient-to-b from-[#E63946]/10 to-[#111] border-[#E63946]/50"
                    : "bg-[#111] border-white/5 hover:border-white/20"
                }`}>
                  {p.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-red px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-heading text-lg font-bold uppercase tracking-wider mb-4">{p.name}</h3>
                  <div className="mb-6">
                    <span className="font-heading text-4xl font-bold">AED {p.price}</span>
                    <span className="text-gray-400 text-sm">{p.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {p.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-[#E63946] mt-0.5">✓</span>{f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/971585324519?text=Hi!%20I'm%20interested%20in%20the%20${encodeURIComponent(p.name)}%20membership`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center py-3 rounded font-heading font-bold uppercase tracking-wider transition ${
                      p.highlight
                        ? "gradient-red hover:opacity-90"
                        : "border border-white/20 hover:border-[#E63946] hover:text-[#E63946]"
                    }`}
                  >
                    Get Started
                  </a>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRAINERS ── */}
      <section id="trainers" className="section-padding max-w-7xl mx-auto">
        <FadeUp className="text-center mb-14">
          <p className="text-[#E63946] font-heading tracking-[0.3em] uppercase text-sm mb-2">Meet The Team</p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase">Elite Coaches</h2>
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((t, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="group relative rounded-xl overflow-hidden bg-[#111] border border-white/5 hover:border-[#E63946]/40 transition-all duration-300">
                <div className="relative h-72 overflow-hidden">
                  <Image src={t.img} alt={t.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold uppercase">{t.name}</h3>
                  <p className="text-[#E63946] text-sm mb-1">{t.role}</p>
                  <p className="text-gray-500 text-xs">{t.cert}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="section-padding bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-14">
            <p className="text-[#E63946] font-heading tracking-[0.3em] uppercase text-sm mb-2">Real Results</p>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase">What Members Say</h2>
          </FadeUp>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="bg-[#111] rounded-xl p-6 border border-white/5 hover:border-white/10 transition h-full flex flex-col">
                  <div className="text-[#E63946] mb-3">{"★".repeat(t.rating)}</div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-grow">&ldquo;{t.text}&rdquo;</p>
                  <p className="font-heading font-bold uppercase mt-4 text-sm">— {t.name}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── GOOGLE MAPS ── */}
      <section className="w-full">
        <iframe
          title="Apex Fitness Dubai location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.8!2d55.286!3d25.2466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE0JzQ3LjgiTiA1NcKwMTcnMTAuMCJF!5e0!3m2!1sen!2sae!4v1"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        />
      </section>

      {/* ── CONTACT / BOOKING CTA ── */}
      <section id="contact" className="section-padding">
        <div className="max-w-4xl mx-auto">
          <FadeUp className="text-center mb-12">
            <p className="text-[#E63946] font-heading tracking-[0.3em] uppercase text-sm mb-2">Ready to Start?</p>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase">Book Your Free Trial</h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">Fill the form below or message us directly on WhatsApp. Your first session is on us.</p>
          </FadeUp>
          <FadeUp>
            {formSent ? (
              <div className="text-center py-12">
                <p className="text-3xl mb-4">✅</p>
                <p className="font-heading text-2xl font-bold uppercase">Message Sent!</p>
                <p className="text-gray-400 mt-2">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form
                action="https://formspree.io/f/PLACEHOLDER"
                method="POST"
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSent(true);
                }}
                className="grid sm:grid-cols-2 gap-4"
              >
                <input name="name" required placeholder="Full Name" className="bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#E63946] focus:outline-none transition" />
                <input name="phone" required placeholder="Phone / WhatsApp" className="bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#E63946] focus:outline-none transition" />
                <input name="email" type="email" placeholder="Email (optional)" className="bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#E63946] focus:outline-none transition" />
                <select name="interest" className="bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-gray-400 focus:border-[#E63946] focus:outline-none transition">
                  <option value="">Select Program</option>
                  <option>Strength & Conditioning</option>
                  <option>HIIT & Cardio</option>
                  <option>Bodybuilding</option>
                  <option>Boxing & MMA</option>
                  <option>Functional Fitness</option>
                  <option>Personal Training</option>
                </select>
                <textarea name="message" rows={3} placeholder="Anything else? (optional)" className="sm:col-span-2 bg-[#111] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#E63946] focus:outline-none transition resize-none" />
                <button type="submit" className="sm:col-span-2 gradient-red py-4 rounded-lg font-heading text-lg font-bold uppercase tracking-wider hover:opacity-90 transition">
                  Book Free Trial →
                </button>
              </form>
            )}
          </FadeUp>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0A0A0A] border-t border-white/5 py-12 px-4">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-8 text-sm text-gray-400">
          <div>
            <p className="font-heading text-xl font-bold text-white mb-3">APEX<span className="text-gradient"> FITNESS</span></p>
            <p>Al Mina Road, Dubai, UAE</p>
            <p>Open Daily: 5 AM – 1 AM</p>
            <p className="mt-2">+971 58 532 4519</p>
          </div>
          <div>
            <p className="font-heading font-bold text-white uppercase mb-3">Quick Links</p>
            <div className="space-y-2">
              <a href="#programs" className="block hover:text-white transition">Programs</a>
              <a href="#pricing" className="block hover:text-white transition">Pricing</a>
              <a href="#trainers" className="block hover:text-white transition">Trainers</a>
              <a href="#contact" className="block hover:text-white transition">Contact</a>
            </div>
          </div>
          <div>
            <p className="font-heading font-bold text-white uppercase mb-3">Follow Us</p>
            <div className="space-y-2">
              <a href="#" className="block hover:text-white transition">Instagram</a>
              <a href="#" className="block hover:text-white transition">Facebook</a>
              <a href="#" className="block hover:text-white transition">TikTok</a>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          © 2026 Apex Fitness Dubai. All rights reserved.
        </div>
      </footer>

      {/* ── WHATSAPP FLOATING ── */}
      <a
        href="https://wa.me/971585324519"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.052 9.376L1.056 32l6.834-1.952A15.93 15.93 0 0016.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.31 22.608c-.39 1.098-1.924 2.01-3.148 2.276-.838.178-1.932.32-5.618-1.208-4.712-1.954-7.746-6.744-7.982-7.058-.226-.314-1.9-2.53-1.9-4.826s1.202-3.424 1.63-3.892c.39-.426 1.028-.638 1.64-.638.198 0 .376.01.536.018.468.02.702.048 1.012.784.386.918 1.33 3.244 1.446 3.48.118.236.236.554.076.868-.15.322-.282.522-.518.8-.236.276-.496.616-.71.826-.236.236-.482.494-.206.968.274.474 1.222 2.014 2.624 3.264 1.804 1.608 3.324 2.106 3.798 2.342.474.236.75.198 1.026-.118.282-.322 1.208-1.404 1.53-1.886.314-.474.638-.394 1.074-.236.44.158 2.76 1.302 3.234 1.54.474.236.79.354.908.552.118.198.118 1.146-.272 2.244z" />
        </svg>
      </a>
    </main>
  );
}
