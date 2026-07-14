import { Section, Title, Card, Divider } from "./Education.styles";

const Education = () => {
  return (
    <Section>

      <Title>🎓 Education</Title>

      <Card>

        <h3>B.E. - Computer Science (Data Science)</h3>

        <p><strong>College:</strong> AMC Engineering College</p>

        <p><strong>Duration:</strong> 2022 - 2026</p>

        <p><strong>CGPA:</strong> 7.96</p>

        <Divider />

        <h3>Pre-University (PCMB)</h3>

        <p><strong>College:</strong> Sarvodaya Pre-University College (SSPU)</p>

        <p><strong>Board:</strong> Karnataka State Board</p>

        <p><strong>Duration:</strong> 2020 - 2022</p>

        <p><strong>Percentage:</strong> 93%</p>

        <Divider />

        <h3>SSLC</h3>

        <p><strong>School:</strong> Stella Maris School, Tiptur</p>

        <p><strong>Board:</strong> Karnataka State Board</p>

        <p><strong>Duration:</strong> 2019 - 2020</p>

        <p><strong>Percentage:</strong> 90%</p>

      </Card>

    </Section>
  );
};

export default Education;