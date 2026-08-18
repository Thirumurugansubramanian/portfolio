import { motion } from "framer-motion";
import { education, achievements } from "../data";
import "./education.css";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="section-head">
        <div>
          <div className="eyebrow">Background</div>
          <h2>Education &amp; achievements</h2>
        </div>
        <span className="index mono">SEC / 05</span>
      </div>

      <div className="edu-grid">
        <div className="edu-col">
          <h4 className="edu-col-title mono">Education</h4>
          <div className="edu-timeline">
            {education.map((e, i) => (
              <motion.div
                key={e.id + i}
                className="edu-item"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <div className="edu-item-dot" />
                <div className="edu-item-body">
                  <div className="edu-item-period mono">{e.period}</div>
                  <h3>{e.school}</h3>
                  <p className="edu-item-program">{e.program}</p>
                  <p className="edu-item-detail mono">
                    {e.detail} · {e.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="edu-col">
          <h4 className="edu-col-title mono">Achievements</h4>
          <div className="ach-list">
            {achievements.map((a, i) => (
              <motion.div
                key={a.id}
                className="ach-item hud-frame"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <h3>{a.title}</h3>
                <p className="ach-issuer mono">{a.issuer}</p>
                <p className="ach-detail">{a.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
