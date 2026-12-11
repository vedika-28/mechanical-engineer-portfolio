
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { Linkedin, Github } from "lucide-brands";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="eyebrow">04 / LET'S CONNECT</span>

        <h2>
          HAVE A
          <br />
          <span>PROJECT?</span>
        </h2>

        <p>
          Have an interesting engineering project or opportunity?
          Let's connect and build something innovative together.
        </p>

        <a
          href="mailto:yourmail@example.com"
          className="primary-btn"
        >
          START A CONVERSATION <ArrowUpRight size={17} />
        </a>
      </motion.div>

      <motion.div
        className="contact-details"
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="contact-item">
          <Mail />
          <div>
            <span>EMAIL</span>
            <a href="mailto:yourmail@example.com">
              yourmail@example.com
            </a>
          </div>
        </div>

        <div className="contact-item">
          <MapPin />
          <div>
            <span>LOCATION</span>
            <p>India</p>
          </div>
        </div>

        <div className="contact-item">
          <Linkedin />
          <div>
            <span>LINKEDIN</span>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              Connect with me ↗
            </a>
          </div>
        </div>

        <div className="contact-item">
          <Github />
          <div>
            <span>GITHUB</span>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              View my work ↗
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
