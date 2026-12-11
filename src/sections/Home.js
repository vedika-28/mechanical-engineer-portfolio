
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

export default function Home({ scrollToSection }) {
  return (
    <section className="section home-section" id="home">
      <div className="home-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="status-dot" />
          MECHANICAL ENGINEER / PORTFOLIO 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          ENGINEERING
          <br />
          <span>THE FUTURE.</span>
        </motion.h1>

        <motion.p
          className="home-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Hello, I'm <strong>YOUR NAME</strong>, a Mechanical Engineer
          passionate about innovative design, advanced manufacturing
          and transforming ideas into practical engineering solutions.
        </motion.p>

        <motion.div
          className="home-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <button
            className="primary-btn"
            onClick={() => scrollToSection("projects")}
          >
            EXPLORE PROJECTS <ArrowUpRight size={16} />
          </button>

          <a
            href="/resume.pdf"
            className="secondary-btn"
            download
          >
            DOWNLOAD CV <Download size={16} />
          </a>
        </motion.div>

        <motion.div
          className="home-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <div>
            <strong>03+</strong>
            <span>PROJECTS</span>
          </div>
          <div>
            <strong>05+</strong>
            <span>TECHNICAL SKILLS</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>PASSION FOR DESIGN</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="home-image-wrapper"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="image-number">ENGINEERING / 001</div>

        <img
          src="/images/profile.jpeg"
          alt="Mechanical Engineer"
          className="profile-image"
        />

        <div className="image-bottom-label">
          <span>DESIGN</span>
          <span>CREATE</span>
          <span>INNOVATE</span>
        </div>
      </motion.div>

      <button
        className="scroll-indicator"
        onClick={() => scrollToSection("projects")}
      >
        SCROLL TO EXPLORE <ArrowDown size={15} />
      </button>
    </section>
  );
}
