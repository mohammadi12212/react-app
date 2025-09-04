import { useState } from "react";
import DisplayTodo from "./DisplayTodo";f
export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState({ todo: "", completed: false });
  function handleSubmit(e) {
    e.preventDefault();
    setTodos([...todos, todo]);
    setTodo({ todo: "", completed: false });
  }
  return (
    <div className="flex justify-center items-center flex-col">
      <h1 className="w-full h-12 bg-gray-700 text-white text-center text-2xl">
        Todo App
      </h1>
      <div className="w-[60%] mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="flex justify-center items-start">
            <input
              value={todo.todo}
              onChange={(e) =>
                setTodo({ todo: e.target.value, completed: false })
              }
              placeholder="What is your mind?"
              type="text"
              className="border w-[50%] focus:outline-0 py-4 px-6 mr-0 border-t-0 border-l-0 rounded-tr-none rounded-br-none placeholder:text-gray-700 m-3"
            />
            <button className="py-4 m-3 px-6 bg-gray-700 rounded-md ml-0 text-white rounded-bl-none rounded-tl-none">
              Add
            </button>
          </div>
        </form>
      </div>
      {todos.map((item) => (
        <DisplayTodo
          todo={item.todo}
          check={item.completed}
          key={item.todo}
          todos={todos}
          setTodos={setTodos}
        />
      ))}
      <div className="bg-gray-700 text-white absolute bottom-0 py-4 px-6 flex justify-between w-full">
        <div className="text-center text-xl font-bold">
          <h1>All tasks: {todos.length}</h1>
        </div>
        <div>
          <h1 className="text-center text-xl font-bold">completed tasks: 0</h1>
        </div>
      </div>
    </div>
  );
}
