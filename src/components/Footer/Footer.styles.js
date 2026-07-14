import styled from "styled-components";

export const FooterContainer = styled.footer`
  text-align: center;
  padding: 15px 0;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  border-top: 1px solid rgba(0,0,0,.08);
  .links{
    margin-top:15px;
    display:flex;
    justify-content:center;
    gap:25px;
}

.links a{
    font-size:24px;
    transition:.3s;
}

.links a:hover{
    color:${({ theme }) => theme.primary};
    transform:translateY(-3px);
}

h3{
    margin-bottom:10px;
}
`;