import {
  Section,
  Title,
  Category,
  CategoryTitle,
  SkillWrapper,
  Card,
} from "./Skills.styles";

const Skills = () => {
  return (
    <Section>

      <Title>🛠 Technical Skills</Title>

      <Category>
        <CategoryTitle>💻 Frontend</CategoryTitle>

        <SkillWrapper>
          <Card>React.js</Card>
          <Card>JavaScript (ES6+)</Card>
          <Card>HTML5</Card>
          <Card>CSS3</Card>
          <Card>Bootstrap</Card>
          <Card>Styled Components</Card>
          <Card>React Router</Card>
          <Card>Vite</Card>
        </SkillWrapper>
      </Category>

      <Category>
        <CategoryTitle>⚙ Backend</CategoryTitle>

        <SkillWrapper>
          <Card>ASP.NET Core Web API</Card>
          <Card>C#</Card>
          <Card>ADO.NET</Card>
          <Card>REST API</Card>
          <Card>JWT Authentication</Card>
          <Card>Swagger</Card>
        </SkillWrapper>
      </Category>

      <Category>
        <CategoryTitle>🧪 Testing</CategoryTitle>

        <SkillWrapper>
          <Card>Manual Testing</Card>
          <Card>Selenium WebDriver</Card>
          <Card>TestNG</Card>
          <Card>Maven</Card>
          <Card>POM</Card>
        </SkillWrapper>
      </Category>

      <Category>
        <CategoryTitle>🗄 Database</CategoryTitle>

        <SkillWrapper>
          <Card>SQL Server</Card>
          <Card>MySQL</Card>
          <Card>MongoDB</Card>
        </SkillWrapper>
      </Category>

      <Category>
        <CategoryTitle>👨‍💻 Programming</CategoryTitle>

        <SkillWrapper>
          <Card>Java</Card>
          <Card>Python</Card>
          <Card>C</Card>
          <Card>R</Card>
        </SkillWrapper>
      </Category>

      <Category>
        <CategoryTitle>🤖 AI & Data Science</CategoryTitle>

        <SkillWrapper>
          <Card>Machine Learning</Card>
          <Card>NLP</Card>
          <Card>Pandas</Card>
          <Card>NumPy</Card>
          <Card>Scikit-learn</Card>
          <Card>Hugging Face</Card>
          <Card>EasyOCR</Card>
          <Card>Tesseract OCR</Card>
        </SkillWrapper>
      </Category>

      <Category>
        <CategoryTitle>🛠 Tools & Platforms</CategoryTitle>

        <SkillWrapper>
          <Card>Git</Card>
          <Card>GitHub</Card>
          <Card>Visual Studio</Card>
          <Card>VS Code</Card>
          <Card>Postman</Card>
          <Card>Power BI</Card>
          <Card>Tableau</Card>
        </SkillWrapper>
      </Category>

    </Section>
  );
};

export default Skills;