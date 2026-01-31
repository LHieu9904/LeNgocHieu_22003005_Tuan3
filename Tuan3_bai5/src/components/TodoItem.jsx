function TodoItem({ todo, deleteTodo }) {
  return (
    <li style={{ marginTop: "10px" }}>
      {todo.text}
      <button
        style={{ marginLeft: "10px" }}
        onClick={() => deleteTodo(todo.id)}
      >
        X
      </button>
    </li>
  );
}

export default TodoItem;
