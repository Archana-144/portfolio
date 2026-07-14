import styled from "styled-components";

export const Section = styled.section`
  padding: 60px 8%;
`;

export const Title = styled.h2`
  text-align: center;
  font-size: 42px;
  margin-bottom: 45px;
  color: ${({ theme }) => theme.primary};
`;

export const Category = styled.div`
  margin-bottom: 35px;
`;

export const CategoryTitle = styled.h3`
  margin-bottom: 18px;
  color: ${({ theme }) => theme.primary};
`;

export const SkillWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 10px 18px;
  border-radius: 30px;
  font-weight: 500;
  box-shadow: 0 5px 12px rgba(0,0,0,.08);
  transition: .3s;

  &:hover{
    background: ${({ theme }) => theme.primary};
    color: white;
    transform: translateY(-3px);
  }
`;