import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import styled from "styled-components";
import recruitment from "../assets/images/recruitment.png";
import green from "../assets/images/green-genie.jpg";
import task from "../assets/images/task-manager.png";



const Container = styled.div`
padding:60px 8%;
`;

const Heading = styled.h1`
text-align:center;
font-size:48px;
margin-bottom:50px;
color:${({theme})=>theme.primary};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 40px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Projects = ({ darkMode, toggleTheme }) => {
  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme}/>

      <Container>

        <Heading>Featured Projects</Heading>

        <Grid>

          <ProjectCard
          image={recruitment}
            title="Recruitment Management System"
            description="Full Stack Recruitment Portal with JWT Authentication, Job Posting, Candidate Management and SQL Server integration."
            technologies={[
              "React",
              ".NET",
              "SQL Server",
              "JWT",
              "Swagger"
            ]}
            github="https://github.com/Archana-144/Recruitment-Management-System.git"
          />

            <ProjectCard
            image={task}
  title="Task Manager"
  description="Developed a responsive task management application using React that enables users to create, update, delete, and organize daily tasks efficiently. Implemented component-based architecture and state management to provide a smooth and interactive user experience."
  technologies={[
    "React",
    "JavaScript",
    "HTML",
    "CSS"
  ]}
  github="https://github.com/Archana-144/task-manager-react"
/>
         

         <ProjectCard
         image={green}
  title="Green Genie"
  description="Developed a sustainable product recommendation platform that helps users discover eco-friendly alternatives. The application promotes environmentally conscious purchasing by recommending products based on sustainability and user preferences."
  technologies={[
    "React",
    "JavaScript",
    "HTML",
    "CSS"
  ]}
  github="https://github.com/Archana-144/green-genie"
/>
<ProjectCard
  title="Library Management System"
  description="Built a database-driven library management system to manage books, members, borrowing, and return transactions. Designed SQL queries and database relationships to efficiently handle library operations."
  technologies={[
    "SQL",
    "SQL Server",
    "Database Design"
  ]}
  github="https://github.com/Archana-144/Library-Management-SQL-Project"
/>
<ProjectCard
  title="Snapdeal Selenium Automation"
  description="Automated end-to-end testing of the Snapdeal website using Selenium WebDriver. Implemented the Page Object Model (POM), automated product search and navigation workflows, and validated UI functionality."
  technologies={[
    "Java",
    "Selenium",
    "TestNG",
    "Maven"
  ]}
  github="https://github.com/Archana-144/Snapdeal-Selenium-Automation"
/>
 <ProjectCard
            title="AI & Blockchain Rental System"
            description="Smart Rental Platform using AI tenant verification and Blockchain lease agreements."
            technologies={[
              "Python",
              "Blockchain",
              "MongoDB"
            ]}
            github="#"
          />
        </Grid>

      </Container>

      <Footer/>

    </>
  );
};

export default Projects;