import { FooterContainer } from "./Footer.styles";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = ({ home = false }) => {
  return (
    <FooterContainer>
      {home ? (
        <>
          © 2026 Archana B Y • Built with React + Vite
        </>
      ) : (
        <>
          <h3>Thanks for visiting!</h3>

          <p>© 2026 Archana B Y</p>

          <div className="links">
            <a
              href="https://github.com/Archana-144"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/archana-b-y-6478b82a3/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>

            <a href="mailto:archanayathish144@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </>
      )}
    </FooterContainer>
  );
};

export default Footer;