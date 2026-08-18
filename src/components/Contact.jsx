import { motion } from "framer-motion";
import { profile } from "../data";
import "./contact.css";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <motion.div
        className="contact-panel hud-frame"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="eyebrow">Get in touch</div>
        <h2 className="contact-title">
          Let's build the
          <br />
          next thing together.
        </h2>
        <p className="contact-copy">
          Open to internships, collaborative builds and full-stack roles. Reach out directly — I read every message.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${profile.email}`} className="btn primary">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="btn">
            {profile.phone}
          </a>
        </div>

        <div className="contact-socials mono">
          <a href={profile.socials.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={profile.socials.leetcode} target="_blank" rel="noreferrer">
            LeetCode ↗
          </a>
        </div>
      </motion.div>

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
      </footer>
    </section>
  );
}
