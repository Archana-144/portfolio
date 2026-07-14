import { createGlobalStyle } from "styled-components";
const GlobalStyle = createGlobalStyle`

*{
margin:0;
padding:0;
box-sizing:border-box;
}

html{
	scroll-behavior:smooth;
	font-size: clamp(16px, 1.6vw + 1px, 20px);
}

body{
	background: ${({theme}) => theme.bodyGradient || theme.body};
	color:${({theme})=>theme.text};
	font-family:'Segoe UI',sans-serif;
	transition:.3s;
	background-attachment: fixed;
}

a{
text-decoration:none;
color:inherit;
}

ul{
list-style:none;
}

section{
	padding-block: clamp(36px, 6vw, 72px);
}

`;



export default GlobalStyle;