import styled from "styled-components";

export const Section = styled.section`
  padding:40px 8%;
`;

export const Title = styled.h2`
  text-align: center;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 35px;
  font-size: 42px;
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 35px;
  border-radius: 18px;
  box-shadow: 0 10px 25px rgba(0,0,0,.08);
  transition: .3s;

  h3{
    color:${({ theme }) => theme.primary};
    margin-bottom:12px;
  }

  p{
    margin:8px 0;
    line-height:1.7;
  }

  &:hover{
    transform: translateY(-5px);
  }
`;

export const Divider = styled.hr`
  margin:30px 0;
  opacity:.15;
`;