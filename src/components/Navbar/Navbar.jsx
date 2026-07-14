
import {
  Nav,
  Logo,
  Menu,
  StyledLink,
  ToggleButton,
} from "./Navbar.styles";
import { FaMoon, FaSun } from "react-icons/fa";

const Navbar = ({ darkMode, toggleTheme }) => {
  return (
    <Nav>
      
        <Logo>Archana.</Logo>

        <Menu>
          <li>
            <StyledLink to="/">Home</StyledLink>
          </li>

          <li>
            <StyledLink to="/about">About</StyledLink>
          </li>

          <li>
            <StyledLink to="/projects">Projects</StyledLink>
          </li>

          <li>
            <StyledLink to="/contact">Contact</StyledLink>
          </li>

          <li>
            <ToggleButton onClick={toggleTheme}>
              {darkMode ? <FaSun /> : <FaMoon />}
            </ToggleButton>
          </li>
        </Menu>
    
    </Nav>
  );
};

export default Navbar;