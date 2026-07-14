import styled from "styled-components";

export const HeroContainer = styled.section`
  min-height: calc(100vh - 85px);

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 20px 8%;

  gap: 80px;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    justify-content: center;
    text-align: center;
    height: auto;
    padding: 50px 8%;
  }
`;

export const Left = styled.div`
  flex: 1;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

export const Right = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

export const Greeting = styled.h3`
  font-size: 28px;
  font-weight: 500;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

export const Name = styled.h1`
  font-size:76px;
font-weight:700;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 15px;

  @media (max-width: 768px) {
    font-size: 48px;
  }
`;

export const Role = styled.h2`
  font-size:76px;
font-weight:700;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

export const Description = styled.p`
  max-width: 450px;

  font-size:20px;
line-height:1.9;
  margin-top: 15px;
  margin-bottom: 35px;

  @media (max-width: 768px) {
    max-width: 100%;
    font-size: 16px;
  }
`;

export const ResumeButton = styled.a`
  display: inline-block;
  margin-top: 35px;
  padding:16px 34px;
font-size:17px;
border-radius:12px;
  background: ${({ theme }) => theme.primary};
  color: white;
  
  text-decoration: none;
  transition: .3s;

  &:hover {
    transform: translateY(-3px);
  }
`;

export const Socials = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 30px;
  font-size:32px;

  @media (max-width: 768px) {
    justify-content: center;
  }

  a {
    font-size: 28px;
    color: ${({ theme }) => theme.text};
    transition: .3s;

    &:hover {
      color: ${({ theme }) => theme.primary};
      transform: scale(1.2);
    }
  }
`;

export const ProfileImage = styled.img`
  width: 420px;
  height: 420px;
  border-radius: 50%;
  object-fit: cover;
  border: 8px solid ${({ theme }) => theme.primary};
  box-shadow: 0 15px 40px rgba(0,0,0,.15);
  transition: .3s;

  &:hover {
    transform: scale(1.03);
  }

  @media (max-width: 768px) {
    width: 280px;
    height: 280px;
  }
`;