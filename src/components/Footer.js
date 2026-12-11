
import { ArrowUp } from "lucide-react";

export default function Footer({ scrollToSection }) {
  return (
    <footer className="footer">
      <p>© 2026 MECHANICAL ENGINEER PORTFOLIO</p>

      <button onClick={() => scrollToSection("home")}>
        BACK TO TOP <ArrowUp size={15} />
      </button>

      <p>DESIGNED WITH PRECISION.</p>
    </footer>
  );
}
