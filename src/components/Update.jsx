import { useState } from "react";

export default function Update({ todo, list, setList, setIsEditing }) {
  const [newText, setNewText] = useState(todo.text);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (newText.trim() === "") return;
    setList(list.map((t) => (t === todo ? { ...t, text: newText } : t)));
    setIsEditing(false);
  };

  return (
    <form
      onSubmit={handleUpdate}
      className="flex w-full items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300 shadow-sm"
    >
      <input
        value={newText}
        onChange={(e) => setNewText(e.target.value)}
        type="text"
        className="flex-1 p-2.5 border border-gray-300 rounded-lg 
                   focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition-colors"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => setIsEditing(false)}
          className="px-4 py-2 bg-gray-300 text-black rounded-lg shadow hover:bg-gray-400 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
