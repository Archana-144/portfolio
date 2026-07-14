import styled from "styled-components";

export const AboutContainer = styled.div`
padding:40px 8%;
`;

export const Heading = styled.h1`
  text-align: center;
  font-size:56px;
margin-bottom:25px;
  color: ${({ theme }) => theme.primary};
 
`;

export const Intro = styled.p`
  max-width: 850px;
  margin: auto;
  text-align: center;
  line-height: 1.8;
  font-size: 20px;
  margin-bottom: 60px;
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 18px;
  padding: 35px;
  margin-bottom: 35px;
  box-shadow: 0 8px 25px rgba(0,0,0,.08);
  transition: .3s;

  &:hover{
      transform: translateY(-5px);
  }
`;

export const CardTitle = styled.h2`
  color: ${({ theme }) => theme.primary};
  margin-bottom: 25px;
`;

export const Divider = styled.hr`
  margin:20px 0;
  opacity:.15;
`;

export const SkillCategory = styled.h3`
  margin-bottom:15px;
`;

export const SkillWrapper = styled.div`
  display:flex;
  flex-wrap:wrap;
  gap:12px;
`;

export const Skill = styled.span`
  background:${({ theme }) => theme.primary};
  color:white;
  padding:10px 18px;
  border-radius:30px;
  font-size:15px;
  transition:.3s;

  &:hover{
      transform:scale(1.05);
  }
`;