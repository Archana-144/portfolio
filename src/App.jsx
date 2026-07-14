import { useState } from "react";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "./styles/Theme";
import GlobalStyle from "./styles/GlobalStyle";
import AppRoutes from "./routes/AppRoutes";


function App() {

  const [darkMode,setDarkMode]=useState(false);

  const toggleTheme=()=>{
    setDarkMode(!darkMode);
  }

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <GlobalStyle />
      <AppRoutes
      darkMode={darkMode}
      toggleTheme={toggleTheme}
      />
    </ThemeProvider>
  );
}

export default App;