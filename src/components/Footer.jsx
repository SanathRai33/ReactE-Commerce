import { Container } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="store-footer" id="about">
      <Container className="d-flex justify-content-between align-items-center">
        <h1>The Generics</h1>

        <div className="social-icons">
          <FaYoutube />
          <FaInstagram />
          <FaFacebook />
        </div>
      </Container>
    </footer>
  );
}

export default Footer;