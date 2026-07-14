import styled from "styled-components";

export const ExperienceContainer = styled.section`
  padding: 60px 8%;
`;

export const Heading = styled.h2`
  text-align: center;
  margin-bottom: 35px;
  font-size: 42px;
  color: ${({ theme }) => theme.primary};
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 35px;
  border-radius: 18px;
  box-shadow: 0 10px 25px rgba(0,0,0,.08);
  transition: .3s;

  &:hover{
    transform: translateY(-5px);
  }

  h3{
    color:${({ theme }) => theme.primary};
    margin-bottom:8px;
  }

  h4{
    margin-bottom:20px;
    font-weight:500;
  }

  ul{
    margin-left:20px;
    line-height:2;
  }

  li{
    margin-bottom:8px;
  }
`;