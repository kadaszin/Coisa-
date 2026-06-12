import { TaskRow, Button } from "../styles/components/Tarefa.styles";

function TarefaItem({ tarefa, concluir, remover }) {
  return (
    <TaskRow>
      <span
        style={{
          textDecoration: tarefa.concluida
            ? "line-through"
            : "none"
        }}
      >
        {tarefa.texto}
      </span>

      <div>
        <Button onClick={() => concluir(tarefa.id)}>
          ✓
        </Button>

        <Button
          onClick={() => remover(tarefa.id)}
          style={{ marginLeft: "5px" }}
        >
          ✕
        </Button>
      </div>
    </TaskRow>
  );
}

export default TarefaItem;