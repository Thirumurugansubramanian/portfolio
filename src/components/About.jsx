import { motion } from "framer-motion";
import { profile } from "../data";
import "./about.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-head">
        <div>
          <div className="eyebrow">About</div>
          <h2>The engineer behind the build</h2>
        </div>
        <span className="index mono">SEC / 01</span>
      </div>

      <div className="about-grid">
        <motion.div
          className="about-photo hud-frame"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src="/photo.jpeg" alt={profile.name} onError={(e) => (e.currentTarget.src = "/photo-placeholder.svg")} />
          <div className="about-photo-tag mono">
            <span>IMG_001</span>
            <span>{profile.location}</span>
          </div>
        </motion.div>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="about-lead">{profile.bio}</p>

          <div className="about-facts">
            <div className="about-fact">
              <span className="mono about-fact-label">Location</span>
              <span>{profile.location}</span>
            </div>
            <div className="about-fact">
              <span className="mono about-fact-label">Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="about-fact">
              <span className="mono about-fact-label">Phone</span>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </div>
            <div className="about-fact">
              <span className="mono about-fact-label">Status</span>
              <span>Open to internships &amp; collaborations</span>
            </div>
          </div>

          <div className="about-tags">
            <span className="tag">Robotics</span>
            <span className="tag">Embedded C</span>
            <span className="tag">Full-Stack Dev</span>
            <span className="tag">MySQL</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
