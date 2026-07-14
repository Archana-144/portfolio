import styled from "styled-components";

export const Section = styled.section`
  padding: 50px 8%;
`;

export const Heading = styled.h2`
  text-align: center;
  font-size: 42px;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 35px;
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 35px;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.border};

  box-shadow: 0 10px 30px rgba(0,0,0,.08);

  transition: .3s;

  &:hover{
    transform: translateY(-6px);
  }
`;

export const Title = styled.h3`
  color: ${({ theme }) => theme.primary};
  font-size: 26px;
  margin-bottom: 12px;
`;

export const Journal = styled.p`
  font-weight: 600;
  margin-bottom: 18px;
`;

export const Description = styled.p`
  line-height: 1.8;
  font-size: 17px;
`;