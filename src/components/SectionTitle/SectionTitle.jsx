import React from "react";
import styled from "styled-components";

const Title = styled.h2`
  font-size: clamp(1.8rem, 2.6vw, 2.6rem);
  color: ${({ theme }) => theme.primary};
  margin: 0 0 18px 0;
  position: relative;
  display: inline-block;
  padding-bottom: 8px;

  &::after{
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    height: 8px;
    width: 56%;
    background: ${({ theme }) => theme.primary};
    opacity: .14;
    border-radius: 6px;
  }
`;

const Accent = styled.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary};
  margin-right: 10px;
  box-shadow: 0 6px 18px rgba(56,189,248,.12);
  vertical-align: middle;
`;

export default function SectionTitle({ children, showAccent = false }) {
  return (
    <Title>
      {showAccent && <Accent />} {children}
    </Title>
  );
}
