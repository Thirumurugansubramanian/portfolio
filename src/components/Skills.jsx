import { motion } from "framer-motion";
import { skills } from "../data";
import "./skills.css";

function Bar({ name, level, delay }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar-head mono">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="section-head">
        <div>
          <div className="eyebrow">Capabilities</div>
          <h2>Toolkit</h2>
        </div>
        <span className="index mono">SEC / 04</span>
      </div>

      <div className="skills-grid">
        <div className="skills-col hud-frame">
          <h4 className="skills-col-title mono">Languages</h4>
          {skills.languages.map((s, i) => (
            <Bar key={s.name} {...s} delay={i * 0.08} />
          ))}
        </div>

        <div className="skills-col hud-frame">
          <h4 className="skills-col-title mono">Front-End</h4>
          {skills.web.map((s, i) => (
            <Bar key={s.name} {...s} delay={i * 0.08} />
          ))}

          <h4 className="skills-col-title mono skills-col-title--spaced">Database</h4>
          {skills.data.map((s, i) => (
            <Bar key={s.name} {...s} delay={i * 0.08} />
          ))}
        </div>

        <div className="skills-col hud-frame">
          <h4 className="skills-col-title mono">Tools &amp; Practice</h4>
          <ul className="skills-tools">
            {skills.tools.map((t) => (
              <li key={t}>
                <span className="skills-tools-dot" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
