import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";
import styled from "styled-components";

const HomeContainer = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
`;

const HeroWrapper = styled.div`
  flex: 1;
`;

const Home = ({ darkMode, toggleTheme }) => {
  return (
    <HomeContainer>
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <HeroWrapper>
        <Hero />
      </HeroWrapper>

      <Footer home />
    </HomeContainer>
  );
};

export default Home;