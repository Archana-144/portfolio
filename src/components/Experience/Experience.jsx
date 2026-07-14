import { ExperienceContainer, Heading, Card } from "./Experience.styles";

const Experience = () => {
  return (
    <ExperienceContainer>

      <Heading>💼 Experience</Heading>

      <Card>

        <h3>Associate Software Engineer Trainee</h3>

        <h4>Sysfore Technologies</h4>

        <p><strong>Duration:</strong> May 2026- Present</p>

        <br />

        <ul>
          <li>✔ Developing responsive web applications using React.js.</li>

          <li>✔ Building RESTful APIs using ASP.NET Core Web API.</li>

          <li>✔ Working with SQL Server, ADO.NET and Stored Procedures.</li>

          <li>✔ Implementing JWT Authentication and API Security.</li>

          <li>✔ Version control using Git and GitHub.</li>

          <li>✔ Performing Manual Testing and API testing using Swagger.</li>

        </ul>

      </Card>

    </ExperienceContainer>
  );
};

export default Experience;