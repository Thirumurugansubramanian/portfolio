import { motion } from "framer-motion";
import { experience } from "../data";
import "./experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="section-head">
        <div>
          <div className="eyebrow">Experience</div>
          <h2>On the job</h2>
        </div>
        <span className="index mono">SEC / 03</span>
      </div>

      <motion.div
        className="exp-card hud-frame"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="exp-side">
          <span className="tag">{experience.period}</span>
          <h3>{experience.role}</h3>
          <p className="exp-company mono">{experience.company}</p>
          <div className="exp-stack">
            {experience.stack.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="exp-main">
          <p className="exp-summary">{experience.summary}</p>
          <ul className="exp-points">
            {experience.points.map((pt, i) => (
              <li key={i}>
                <span className="exp-points-idx mono">{String(i + 1).padStart(2, "0")}</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
