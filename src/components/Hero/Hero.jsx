import profile from "../../assets/images/profile.png";
import {
  HeroContainer,
  Left,
  Right,
  Greeting,
  Name,
  Role,
  Description,
  ResumeButton,
  Socials,
  ProfileImage,
} from "./Hero.styles";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";

const Hero = () => {
  return (
    <HeroContainer>

      <Left>

        <Greeting>Hello, I'm</Greeting>

        <Name>Archana B Y</Name>

       <Role>
     Full Stack Developer 

</Role>
       <Description>
  Passionate about building responsive web applications using
  React and .NET. Skilled in Automation Testing, SQL,
  Java and  development.
</Description>

     <ResumeButton href="/resume.pdf" download>
    <FaDownload />
    &nbsp; Download Resume
</ResumeButton>

        <Socials>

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

        </Socials>

      </Left>

      <Right>
<ProfileImage
  src={profile}
  alt="Archana"
/>
      </Right>

    </HeroContainer>
  );
};

export default Hero;