import { HeaderContainer, ThemeButton } from "../styles/components/Header.styles";

function Header({ toggleTheme, darkMode }) {
  return (
    <HeaderContainer>
      <h1>Lista de Tarefas</h1>

      <ThemeButton onClick={toggleTheme}>
        {darkMode ? "☀️ Claro" : "🌙 Escuro"}
      </ThemeButton>
    </HeaderContainer>
  );
}

export default Header;