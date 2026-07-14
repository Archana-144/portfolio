import profile from "../../assets/images/profile.png";
import {
  AboutContainer,
  Layout,
  ProfileImage,
  Info,
  Heading,
  Text,
} from "./AboutSection.styles";

const AboutSection = () => {
  return (
    <AboutContainer>
      <Layout>
        <ProfileImage src={profile} alt="Profile" />

        <Info>
          <Heading>About Me</Heading>

          <Text>
            Hello! I'm <strong>Archana B Y</strong>, an Associate Software
            Engineer Trainee with a strong interest in React, .NET,
            Automation Testing, and Full Stack Development. I enjoy
            building responsive, user-friendly applications and continuously
            learning new technologies to enhance my development skills.
          </Text>
        </Info>
      </Layout>
    </AboutContainer>
  );
};

export default AboutSection;