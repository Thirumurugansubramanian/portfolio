import { motion } from "framer-motion";
import HeroScene from "./HeroScene";
import { profile, stats } from "../data";
import "./hero.css";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  return (
    <section id="top" className="hero grid-bg">
      <div className="hero-scene">
        <HeroScene />
      </div>
      <div className="hero-vignette" />

      <div className="hero-content">
        <motion.div {...fade(0)} className="eyebrow">
          Portfolio // {profile.location}
        </motion.div>

        <motion.h1 {...fade(0.08)} className="hero-title">
          {profile.name}
        </motion.h1>

        <motion.p {...fade(0.16)} className="hero-role mono">
          {profile.focus}
        </motion.p>

        <motion.p {...fade(0.24)} className="hero-tagline">
          {profile.tagline}
        </motion.p>

        <motion.div {...fade(0.32)} className="hero-actions">
          <a href="#projects" className="btn primary">
            View projects
          </a>
          <a href="#contact" className="btn">
            Contact me
          </a>
        </motion.div>
      </div>

      <motion.div {...fade(0.5)} className="hero-stats">
        {stats.map((s) => (
          <div key={s.label} className="hero-stat">
            <div className="hero-stat-value mono">
              {s.value}
              <span>{s.unit}</span>
            </div>
            <div className="hero-stat-label">{s.label}</div>
          </div>
        ))}
      </motion.div>

      <div className="hero-scroll mono">
        <span>SCROLL</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
