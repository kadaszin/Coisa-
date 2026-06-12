import { useState } from "react";
import { Input, Button } from "../styles/components/Tarefa.styles";

function FormularioTarefa({ adicionarTarefa }) {
  const [texto, setTexto] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!texto.trim()) return;

    adicionarTarefa(texto);
    setTexto("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Digite uma tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <Button type="submit">
        Adicionar
      </Button>
    </form>
  );
}

export default FormularioTarefa;