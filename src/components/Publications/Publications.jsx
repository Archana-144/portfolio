import { Section, Heading, Card, Title, Journal, Description } from "./Publications.styles";

const Publications = () => {
  return (
    <Section>

      <Heading>📄 Research & Publications</Heading>

      <Card>

        <Title>
          AI & Blockchain Based Smart Rental System
        </Title>

        <Journal>
          Research Paper | 2026 | NCRIE
        </Journal>

        <Description>
          Developed a smart rental platform integrating Artificial Intelligence
          for tenant verification and Blockchain technology for secure rental
          agreements. The research focuses on fraud prevention, transparency,
          and efficient property management using modern decentralized
          technologies.
        </Description>

      </Card>

    </Section>
  );
};

export default Publications;