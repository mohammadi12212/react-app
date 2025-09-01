import { useState } from "react";

export default function DisplayTodo({ todo }) {
  const [check, setCheck] = useState(false);
  function handleChange(e) {
    setCheck(e.target.checked);
  }
  return (
    <div className="w-[35%] mx-auto flex border-b justify-between">
      <div className="w-[40%] text-2xl flex my-1">
        <input
          type="checkbox"
          onChange={(e) => handleChange(e)}
          className="form-checkbox border"
        />
        <h1 className="p-3 text-2xl font-bold">{todo}</h1>
      </div>
      <i className="fas fa-trash p-4"></i>
    </div>
  );
}
