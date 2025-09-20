import TodoInput from "./TodoInput";



export default function List({ todos, setTodos }) {
    const toggleTodoStatus = (index) => {
        const newTodos = [...todos];
        newTodos[index].status = !newTodos[index].status;
        setTodos(newTodos);
      };

      const deleteTodo = (index) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
      };

      const editTodo = (index, newTitle) => {
        const newTodos = [...todos];
        newTodos[index].title = newTitle;
        setTodos(newTodos);
      };
    return (
    <ul className="list-reset">
        {todos.map((todo, index) => (
        <TodoInput 
          key={index} 
          todo={todo} 
          onToggle={() => toggleTodoStatus(index)}
          onDelete={() => deleteTodo(index)}
          onEdit={(newTitle) => editTodo(index, newTitle)}
        />
        ))}
 
    </ul>
    );
}

