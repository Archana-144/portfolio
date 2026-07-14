import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 1000;

  width: 100%;
  min-height: 90px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 18px 6%;

  background: ${({ theme }) => theme.nav};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);

  transition: 0.3s;

  @media (max-width: 768px) {
    min-height: auto;
    flex-direction: column;
    justify-content: center;
    gap: 18px;
    padding: 18px 5%;
  }
`;

export const Logo = styled.h2`
  color: ${({ theme }) => theme.primary};
  font-size: 38px;
  font-weight: 700;
  letter-spacing: 0.5px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

export const Menu = styled.ul`
  display: flex;
  align-items: center;
  gap: 35px;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 18px;
  }
`;

export const StyledLink = styled(NavLink)`
  text-decoration: none;
  color: ${({ theme }) => theme.text};
  font-size: 17px;
  font-weight: 600;
  transition: 0.3s;
  position: relative;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    color: ${({ theme }) => theme.primary};
  }

  &.active::after {
    content: "";
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 100%;
    height: 3px;
    background: ${({ theme }) => theme.primary};
    border-radius: 10px;
  }

  @media (max-width: 768px) {
    font-size: 16px;

    &.active::after {
      bottom: -5px;
    }
  }
`;

export const ToggleButton = styled.button`
  width: 48px;
  height: 48px;

  border: none;
  border-radius: 12px;
  cursor: pointer;

  background: ${({ theme }) => theme.primary};
  color: white;

  display: flex;
  justify-content: center;
  align-items: center;

  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    width: 45px;
    height: 45px;
  }
`;