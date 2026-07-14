import {
  Card,
  Image,
  Content,
  Title,
  Description,
  TechStack,
  Badge,
  Button,
} from "./ProjectCard.styles";

const ProjectCard = ({
  image,
  title,
  description,
  technologies,
  github,
}) => {
  return (
    <Card>

      <Image
        src={image}
        alt={title}
      />

      <Content>

        <Title>{title}</Title>

        <Description>{description}</Description>

        <TechStack>
          {technologies.map((tech, index) => (
            <Badge key={index}>{tech}</Badge>
          ))}
        </TechStack>

        <Button
          href={github}
          target="_blank"
          rel="noopener noreferrer"
        >
          🔗 View on GitHub
        </Button>

      </Content>

    </Card>
  );
};

export default ProjectCard;