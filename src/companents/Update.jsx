export default function Update({
  updateComponent,
  setUpdateComponent,
  selectedTodo,
  setSelectedTodo,
  SetList,
  list,
}) {
  const handleUpdate = (id) => {
    setUpdateComponent(false);
    SetList(
      list.map((item) => (item.id === id ? { todo: selectedTodo.todo } : item))
    );
  };
  return (
    <div
      className={`fixed top-0 left-0 bg-black/35 ${
        updateComponent ? "flex" : "hidden"
      } justify-center items-center h-screen w-full`}
    >
      <div className="p-6 flex w-xl rounded-md bg-gray-200 gap-6 justify-center items-center">
        <input
          value={selectedTodo.todo}
          onChange={(e) =>
            setSelectedTodo({
              todo: selectedTodo.todo,
            })
          }
          className="p-3 rounded-md w-full border focus:outline-0"
          type="text"
        />
        <button
          onClick={handleUpdate.id}
          className="py-3 px-5 rounded-md text-white bg-gray-500"
        >
          Update
        </button>
      </div>
    </div>
  );
}
