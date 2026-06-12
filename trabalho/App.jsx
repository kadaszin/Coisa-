import { useState } from "react";
import { ThemeProvider } from "styled-components";

import Header from "./components/Header";
import FormularioTarefa from "./components/FormularioTarefa";
import TarefaItem from "./components/TarefaItem";
import Filtros from "./components/Filtros";

import GlobalStyle from "./styles/GlobalStyle";
import { lightTheme, darkTheme } from "./styles/themes";

import {
  Container,
  Card
} from "./styles/components/Tarefa.styles";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [tarefas, setTarefas] = useState([]);

  const [filtro, setFiltro] = useState("todas");

  const adicionarTarefa = (texto) => {
    setTarefas([
      ...tarefas,
      {
        id: Date.now(),
        texto,
        concluida: false
      }
    ]);
  };

  const concluir = (id) => {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id
          ? {
              ...tarefa,
              concluida: !tarefa.concluida
            }
          : tarefa
      )
    );
  };

  const remover = (id) => {
    setTarefas(
      tarefas.filter((tarefa) => tarefa.id !== id)
    );
  };

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === "ativas")
      return !tarefa.concluida;

    if (filtro === "concluidas")
      return tarefa.concluida;

    return true;
  });

  return (
    <ThemeProvider
      theme={darkMode ? darkTheme : lightTheme}
    >
      <GlobalStyle />

      <Container>
        <Card>
          <Header
            darkMode={darkMode}
            toggleTheme={() =>
              setDarkMode(!darkMode)
            }
          />

          <FormularioTarefa
            adicionarTarefa={adicionarTarefa}
          />

          <Filtros
            filtro={filtro}
            setFiltro={setFiltro}
          />

          {tarefasFiltradas.map((tarefa) => (
            <TarefaItem
              key={tarefa.id}
              tarefa={tarefa}
              concluir={concluir}
              remover={remover}
            />
          ))}
        </Card>
      </Container>
    </ThemeProvider>
  );
}

export default App;