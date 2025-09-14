import { useState } from "react";

export default function Form({ list, setL }) {
  const [todo, setTodo] = useState({ id: 0, todo: "" });
  const handleClick = (e) => {
    e.preventDefault();
    setL([...list, todo]);
    setTodo("");
  };
  return (
    <>
      <div className="h-6/12 w-full flex justify-center items-center">
        <form action="" className="flex items-center p-3 rounded-md">
          <input
            value={todo.todo}
            onChange={(e) =>
              setTodo({
                id: Math.floor(Math.random() * 1000),
                todo: e.target.value,
              })
            }
            type="text"
            placeholder="What's in your mind?"
            className="p-3 rounded-md border placeholder:text-[14px] rounded-tr-none rounded-br-none border-r-0 focus:outline-0"
          />
          <button
            onClick={handleClick}
            className="py-3 px-6 bg-blue-500 rounded-tr-md border border-black rounded-br-md text-white hover:bg-blue-600 transition-colors duration-500"
          >
            Save
          </button>
        </form>
      </div>
    </>
  );
}
