
import { motion } from "framer-motion";
import { GraduationCap, Award, Wrench } from "lucide-react";

const education = [
  {
    year: "2022 — 2026",
    degree: "Bachelor of Engineering",
    field: "Mechanical Engineering",
    institute: "YOUR COLLEGE / UNIVERSITY",
  },
  {
    year: "2019 — 2022",
    degree: "Diploma in Engineering",
    field: "Mechanical Engineering",
    institute: "YOUR INSTITUTE",
  },
  {
    year: "2018 — 2019",
    degree: "Secondary Education",
    field: "School Education",
    institute: "YOUR SCHOOL",
  },
];

const skills = [
  { name: "SolidWorks", level: 90 },
  { name: "AutoCAD", level: 85 },
  { name: "CATIA", level: 75 },
  { name: "Mechanical Design", level: 90 },
  { name: "Manufacturing", level: 80 },
];

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="eyebrow">03 / MY BACKGROUND</span>

        <h2>
          EDUCATION &
          <br />
          <span>EXPERTISE.</span>
        </h2>

        <p>
          My academic journey, technical knowledge and continuous
          learning in mechanical engineering.
        </p>
      </motion.div>

      <div className="education-layout">
        <motion.div
          className="education-panel"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="panel-title">
            <GraduationCap />
            <h3>EDUCATION</h3>
          </div>

          <div className="timeline">
            {education.map((item) => (
              <article className="timeline-item" key={item.degree}>
                <span className="year">{item.year}</span>
                <h3>{item.degree}</h3>
                <h4>{item.field}</h4>
                <p>{item.institute}</p>
              </article>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="skills-panel"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="panel-title">
            <Wrench />
            <h3>TECHNICAL SKILLS</h3>
          </div>

          {skills.map((skill) => (
            <div className="skill" key={skill.name}>
              <div className="skill-label">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>

              <div className="skill-bar">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
              </div>
            </div>
          ))}

          <div className="certification">
            <Award />
            <div>
              <h4>CERTIFICATIONS</h4>
              <p>Add your courses and certifications here.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
