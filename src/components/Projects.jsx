import { motion } from "framer-motion";
import { projects } from "../data";
import "./projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section-head">
        <div>
          <div className="eyebrow">Selected Work</div>
          <h2>Builds that sense, decide, and move</h2>
        </div>
        <span className="index mono">SEC / 02</span>
      </div>

      <div className="projects-list">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            className="project hud-frame"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="project-index mono">{p.code}</div>

            <div className="project-body">
              <div className="project-head">
                <div>
                  <h3>{p.name}</h3>
                  <p className="project-tag mono">{p.tag}</p>
                </div>
                <span className="tag project-period">{p.period}</span>
              </div>

              <p className="project-summary">{p.summary}</p>

              <ul className="project-desc">
                {p.description.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>

              <div className="project-footer">
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="project-meta mono">
                  <span>{p.meta.status}</span>
                  <span>·</span>
                  <span>{p.meta.venue}</span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
