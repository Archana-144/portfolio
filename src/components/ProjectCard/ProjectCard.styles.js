import styled from "styled-components";

export const Card = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,.08);
  transition: .3s;
  display: flex;
  flex-direction: column;

  &:hover{
    transform: translateY(-8px);
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
`;

export const Content = styled.div`
  padding: 25px;
`;

export const Title = styled.h3`
  color: ${({ theme }) => theme.primary};
  margin-bottom: 15px;
`;

export const Description = styled.p`
  line-height: 1.7;
  margin-bottom: 20px;
`;

export const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 25px;
`;

export const Badge = styled.span`
  background: ${({ theme }) => theme.primary};
  color: white;
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 14px;
`;

export const Button = styled.a`
  display: inline-block;
  padding: 12px 20px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border-radius: 8px;
  text-decoration: none;
  transition: .3s;

  &:hover{
    opacity:.9;
  }
`;