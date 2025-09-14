import { useEffect, useState } from "react";
import Update from "./Update";

export default function ShowTodo({ list, setList, todo }) {
  const handleDelet = (todo) => {
    setIsOpen(false);
    return setList(list.filter((t) => t.todo !== todo.todo));
  };
  const handleChange = () => {
    setIsOpen(true);
  };
  const [isOpen, setIsOpen] = useState(false);
  const [updateComponent, setUpdateComponent] = useState(false);

  const [selectedTodo, setSelectedTodo] = useState("");
  const handleEdit = () => {
    setSelectedTodo(todo);
    setUpdateComponent(true);
  };
  return (
    <div className="border border-black/25 w-xl mx-auto my-3 relative rounded-md h-fit p-4">
      <div className="flex w-full justify-between items-center">
        <h1 className="text-xl font-bold">{todo.todo}</h1>
        <div className="flex justify-center gap-4">
          <button className="cursor-pointer" onClick={handleChange}>
            <i className="fas text-[18px] fa-trash"></i>
          </button>
          <button onClick={() => handleEdit(todo)}>
            <i className="fas text-[18px] fa-pen"></i>
          </button>
        </div>
      </div>
      <div
        className={` fixed ${
          isOpen ? "flex" : "hidden"
        } w-full h-screen top-0 left-0 bg-black/30 justify-center items-center`}
      >
        <div className="p-6 flex flex-col bg-white">
          <h1>Are you Sure to delete this item?</h1>
          <div className="flex justify-center mt-4 gap-2.5">
            <button
              onClick={() => setIsOpen(false)}
              className="py-2 px-6 rounded-md bg-white border "
            >
              Cancel
            </button>
            <button
              onClick={() => handleDelet(todo)}
              className="py-2 px-6 rounded-md bg-red-500 border text-white"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
      <Update
        updateComponent={updateComponent}
        setUpdateComponent={setUpdateComponent}
        selectedTodo={selectedTodo}
        setSelectedTodo={setSelectedTodo}
        setList={setList}
        list={list}
      />
    </div>
  );
}
