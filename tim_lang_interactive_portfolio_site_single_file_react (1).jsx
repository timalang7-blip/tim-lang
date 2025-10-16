import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const logoSrc = "/logo.png";
const HERO_YOUTUBE_ID = "TIadjNM1Kls";
const YOUTUBE_PLAYLIST_ID = "PLRq7byYSRP7i6wsGB6cHTnT9wCn4z5Q44";
const CONTACT_FORWARD_TO = "tim@lang.ch";
const INSTAGRAM_USERNAME = "timlangproductions";

const primaryBtn = "bg-white text-black hover:bg-neutral-200 focus:ring-2 focus:ring-white/60 transition-all duration-300";
const accentBtn = "bg-blue-600 text-white hover:bg-blue-500 focus:ring-2 focus:ring-blue-400 transition-all duration-300";
const outlineLight = "border border-white/60 text-white hover:bg-white hover:text-black focus:ring-2 focus:ring-white/60 transition-all duration-300";
const fieldBase = "bg-neutral-800/90 text-white placeholder-gray-300 border border-white/30 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 transition-all duration-300";
const sectionDark = "bg-black text-white overflow-hidden";
const sectionDarker = "bg-neutral-900 text-white overflow-hidden";
const borderSubtle = "border border-white/15";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function HeaderNav() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="sticky top-0 z-40 bg-black/70 backdrop-blur border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <motion.a whileHover={{ scale: 1.05 }} href="#home" className="flex items-center gap-3">
          <img src={logoSrc} alt="Tim Lang Productions" className="h-8 w-auto" />
        </motion.a>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {['Home','Portfolio','Musikvideos','Kontakt'].map((item)=> (
            <motion.a key={item} href={`#${item.toLowerCase()}`} whileHover={{ scale:1.05 }} className="text-gray-200 hover:text-white">
              {item}
            </motion.a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yVideo = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacityText = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const scaleTitle = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const yTitle = useSpring(yVideo, { stiffness: 100, damping: 20 });

  return (
    <section id="home" ref={ref} className={`${sectionDark} relative`}>      
      <motion.div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 to-black/90 opacity-40" style={{ opacity: opacityText }} />
      <div className="max-w-6xl mx-auto px-4 py-24 md:py-40 relative z-10">
        <motion.h1 style={{ scale: scaleTitle, opacity: opacityText }} className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-4">
          Tim Lang<br/>Productions
        </motion.h1>
        <motion.p style={{ opacity: opacityText }} className="text-xl md:text-2xl text-gray-200 mb-8">
          Musikvideos, Image- & Werbevideos
        </motion.p>
        <motion.div style={{ opacity: opacityText }} className="flex gap-3">
          <a href="#portfolio"><Button size="lg" className={primaryBtn}>Portfolio ansehen</Button></a>
          <a href="#contact"><Button size="lg" className={accentBtn}>Projekt anfragen</Button></a>
        </motion.div>
      </div>
      <motion.div style={{ y: yVideo }} className="w-full aspect-video overflow-hidden relative">
        <iframe
          className="w-full h-full object-cover"
          src={`https://www.youtube.com/embed/${HERO_YOUTUBE_ID}?rel=0&modestbranding=1&start=229&autoplay=1&mute=1&loop=1&playlist=${HERO_YOUTUBE_ID}`}
          title="Tim Lang — Intro"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
        />
      </motion.div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className={`${sectionDarker} border-t border-white/10`}>
      <Reveal>
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-3">Portfolio</h2>
        </div>
        <div className={`rounded-2xl overflow-hidden ${borderSubtle} shadow-2xl`}>          
          <script src="https://cdn.lightwidget.com/widgets/lightwidget.js"></script>
          <iframe
            src="//lightwidget.com/widgets/f7b7821c911d563c8bf8325a72462291.html"
            scrolling="no"
            allowTransparency={true}
            className="lightwidget-widget w-full"
            style={{ border: 0, width: '100%', height: '600px', overflow: 'hidden' }}
          ></iframe>
        </div>
      </div>
      </Reveal>
    </section>
  );
}

function MusicVideos() {
  return (
    <section id="music" className={`${sectionDark} border-t border-white/10`}>
      <Reveal>
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-3">Musikvideos</h2>
        </div>
        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.5 }} className={`rounded-2xl overflow-hidden shadow-2xl ${borderSubtle} aspect-video bg-black`}>
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/videoseries?list=${YOUTUBE_PLAYLIST_ID}&rel=0&modestbranding=1`}
            title="Tim Lang – Musikvideos"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </motion.div>
      </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`${sectionDarker} border-t border-white/10`}>
      <Reveal>
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-3">Kontakt</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex flex-col gap-3">
              <a href={`https://instagram.com/${INSTAGRAM_USERNAME}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                <Instagram className="w-5 h-5" /> @{INSTAGRAM_USERNAME}
              </a>
              <a href={`mailto:${CONTACT_FORWARD_TO}`} className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                <Mail className="w-5 h-5" /> {CONTACT_FORWARD_TO}
              </a>
            </div>
          </div>
          <Card className={`bg-neutral-950 ${borderSubtle} shadow-2xl`}>
            <CardHeader>
              <CardTitle className="text-white">Schreib mir eine Nachricht</CardTitle>
            </CardHeader>
            <CardContent>
              <form action={`mailto:${CONTACT_FORWARD_TO}`} method="post" encType="text/plain" className="grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-100">Name</label>
                    <Input name="name" placeholder="Dein Name" className={fieldBase} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-100">E-Mail</label>
                    <Input name="email" type="email" placeholder="dein@email.ch" className={fieldBase} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-100">Nachricht</label>
                  <Textarea name="message" placeholder="Worum geht's? Ziel/Stimmung, Timing, Budgetrahmen (optional). Links sind willkommen." rows={5} className={fieldBase} />
                </div>
                <div className="flex gap-3">
                  <Button type="submit" className={accentBtn}>Nachricht senden</Button>
                  <a href={`mailto:${CONTACT_FORWARD_TO}`}><Button type="button" className={outlineLight}>Direkt per E-Mail</Button></a>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <motion.footer initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="bg-black border-t border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Tim Lang Productions</p>
        <div className="flex items-center gap-4">
          <motion.a whileHover={{ scale: 1.1 }} href={`https://instagram.com/${INSTAGRAM_USERNAME}`} target="_blank" rel="noreferrer" className="text-gray-200 hover:text-white">
            <Instagram className="w-5 h-5" />
          </motion.a>
          <motion.a whileHover={{ scale: 1.1 }} href={`mailto:${CONTACT_FORWARD_TO}`} className="text-gray-200 hover:text-white">
            <Mail className="w-5 h-5" />
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
}

export default function TimLangSite() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <HeaderNav />
      <Hero />
      <Portfolio />
      <MusicVideos />
      <Contact />
      <Footer />
    </div>
  );
}
