import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import styled from "styled-components";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Container = styled.div`
  padding: 60px 8%;

  @media (max-width: 768px) {
    padding: 40px 5%;
  }
`;
const Heading = styled.h1`
  text-align: center;
  font-size: 48px;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 50px;

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0,0,0,.08);

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px;
  margin-bottom: 20px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 15px;
`;

const TextArea = styled.textarea`
  width: 100%;
  height: 160px;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #ccc;
  resize: none;
  font-size: 15px;
`;

const Button = styled.button`
  margin-top: 20px;
  padding: 14px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

const Contact = ({ darkMode, toggleTheme }) => {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_b16cftb",
        "template_jpaneie",
        form.current,
        "SnXXA6QYN1av8nCOH"
      )
      .then(() => {
        alert("✅ Message sent successfully!");

        form.current.reset();

        setLoading(false);
      })
      .catch((error) => {
        console.error(error);

        alert("❌ Failed to send message.");

        setLoading(false);
      });
  };

  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <Container>
        <Heading>Let's Connect</Heading>

        <Grid>
          <Card>
            <h2>Contact Information</h2>

            <br />

            <p>
              <FaEnvelope />{" "}
              <a href="mailto:archanayathish144@gmail.com">
                archanayathish144@gmail.com
              </a>
            </p>

            <br />

            <p>
              <FaPhone /> +91-97313433XX
            </p>

            <br />

            <p>
              <FaGithub />{" "}
              <a
                href="https://github.com/Archana-144"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Archana-144
              </a>
            </p>

            <br />

            <p>
              <FaLinkedin />{" "}
              <a
                href="https://www.linkedin.com/in/archana-b-y-6478b82a3/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile
              </a>
            </p>
          </Card>

          <Card>
            <Form ref={form} onSubmit={sendEmail}>
              <Input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
              />

              <Input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
              />

              <Input
                type="text"
                name="subject"
                placeholder="Subject"
                required
              />

              <TextArea
                name="message"
                placeholder="Write your message..."
                required
              />

              <Button type="submit">
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </Form>
          </Card>
        </Grid>
      </Container>

      <Footer />
    </>
  );
};

export default Contact;