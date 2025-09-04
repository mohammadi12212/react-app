import { useState } from "react";

export default function DisplayTodo({ todo, check, todos, setTodos }) {
  function handleChange(name) {
    const newTodos = todos.map((item) => {
      return item.todo === name
        ? { ...item, completed: !item.completed }
        : item;
    });
    setTodos(newTodos);
  }
  const changeStyle = check ? "done" : "";
  return (
    <div className="w-[35%] mx-auto flex border-b justify-between">
      <div className="w-[40%]p-3 text-2xl font-bold flex my-1">
        <input
          type="checkbox"
          checked={check}
          onChange={(e) => handleChange(e)}
          className="form-checkbox border"
        />
        <h1 className={changeStyle} onClick={(todo) => handleChange(todo)}>
          {todo}
        </h1>
      </div>
      <i className="fas fa-trash p-4"></i>
    </div>
  );
}
