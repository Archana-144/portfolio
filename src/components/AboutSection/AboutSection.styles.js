import styled from "styled-components";

export const AboutContainer = styled.section`
  padding-inline: 10%;
  display: flex;
  justify-content: center;
`;

export const Layout = styled.div`
  max-width: 1100px;
  width: 100%;
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 48px;
  align-items: center;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    padding: 0 12px;
    gap: 24px;
  }
`;

export const ProfileImage = styled.img`
  width: 320px;
  height: 320px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  border: 8px solid ${({ theme }) => theme.primary};
  box-shadow: 0 15px 40px rgba(0,0,0,.15);
  transition: .3s;

  &:hover{
    transform: scale(1.03);
  }

  @media (max-width: 800px) {
    width: 220px;
    height: 220px;
    margin: 0 auto;
  }
`;

export const Info = styled.div``;

export const Heading = styled.h2`
  color: ${({ theme }) => theme.primary};
  font-size: 2.1rem;
  margin: 0 0 12px 0;
  letter-spacing: -0.5px;
`;

export const Text = styled.p`
  font-size: 18px;
  line-height: 1.75;
  color: ${({ theme }) => theme.textSecondary || "#444"};
  max-width: 70ch;
  margin: 0;
`;