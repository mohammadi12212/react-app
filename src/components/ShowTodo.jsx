import { useState } from "react";
import Update from "./Update";

export default function ShowTodo({ list, setList, todo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    setIsOpen(false);
    setList(list.filter((t) => t !== todo));
  };

  const toggleComplete = () => {
    setList(
      list.map((t) => (t === todo ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="border border-black/25 w-xl mx-auto my-3 rounded-md h-fit p-4 bg-white shadow-sm">
      {isEditing ? (
        <Update
          todo={todo}
          list={list}
          setList={setList}
          setIsEditing={setIsEditing}
        />
      ) : (
        <div className="flex w-full justify-between items-center">
          <h1
            className={`text-xl font-bold ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </h1>
          <div className="flex justify-center gap-4">
            <button onClick={toggleComplete}>o</button>
            <button onClick={() => setIsEditing(true)}>
              <i className="fas text-[18px] fa-pen"></i>
            </button>
            <button className="cursor-pointer" onClick={() => setIsOpen(true)}>
              <i className="fas text-[18px] fa-trash"></i>
            </button>
          </div>
        </div>
      )}

      {/* modal delete */}
      <div
        className={` fixed ${
          isOpen ? "flex" : "hidden"
        } w-full h-screen top-0 left-0 bg-black/30 justify-center items-center`}
      >
        <div className="p-6 flex flex-col bg-white rounded-md shadow-lg">
          <h1 className="text-lg font-semibold">
            Are you sure to delete this item?
          </h1>
          <div className="flex justify-center mt-4 gap-2.5">
            <button
              onClick={() => setIsOpen(false)}
              className="py-2 px-6 rounded-md bg-white border "
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="py-2 px-6 rounded-md bg-red-500 border text-white"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
