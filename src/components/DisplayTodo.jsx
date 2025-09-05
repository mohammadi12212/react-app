export default function DisplayTodo({ todo, check, todos, setTodos }) {
  function handleChange(e) {
    console.log(e.target.value);
  }

  return (
    <div className="w-[35%] mx-auto flex border-b justify-between">
      <div className="w-[40%]p-3 text-2xl font-bold flex my-1">
        <input
          type="checkbox"
          checked={check}
          onChange={(e) => handleChange(e)}
          className="form-checkbox border"
        />
        <h1 onClick={(todo) => handleChange(todo)}>{todo}</h1>
      </div>
      <i className="fas fa-trash p-4"></i>
    </div>
  );
}
