
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Automated Manufacturing System",
    category: "INDUSTRIAL AUTOMATION",
    description:
      "An engineering concept focused on improving production efficiency through automation.",
    image: "/images/project-1.jpg",
    tools: ["AutoCAD", "SolidWorks", "Manufacturing"],
  },
  {
    number: "02",
    title: "Mechanical Component Design",
    category: "CAD / PRODUCT DESIGN",
    description:
      "3D mechanical component modeling, assembly development and engineering drawings.",
    image: "/images/project-2.jpg",
    tools: ["SolidWorks", "3D Modeling", "CAD"],
  },
  {
    number: "03",
    title: "Industrial Machine Development",
    category: "MACHINE DESIGN",
    description:
      "Mechanical machine design focused on efficiency, precision and functionality.",
    image: "/images/project-3.jpg",
    tools: ["Machine Design", "Analysis", "Engineering"],
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <span className="eyebrow">02 / SELECTED WORK</span>

        <h2>
          ENGINEERING
          <br />
          <span>PROJECTS.</span>
        </h2>

        <p>
          A collection of my engineering work, technical experiments
          and innovative design solutions.
        </p>
      </motion.div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <span className="project-number">{project.number}</span>
              <span className="project-icon">
                <ArrowUpRight />
              </span>
            </div>

            <div className="project-info">
              <span className="eyebrow">{project.category}</span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tags">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
