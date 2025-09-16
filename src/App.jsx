import { useState } from "react";
import Form from "./components/Form";
import ShowTodo from "./components/ShowTodo";

export default function App() {
  const [list, setList] = useState([]);
  const incomplete = list
    .filter((t) => !t.completed)
    .sort((a, b) => b.text.localeCompare(a.text));
  const completed = list
    .filter((t) => t.completed)
    .sort((a, b) => b.text.localeCompare(a.text));

  const sortedList = [...incomplete, ...completed];

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        <i className="fas fa-list-check text-blue-600"></i> Todo App
      </h1>

      <Form list={list} setL={setList} />

      <div className="mt-6 space-y-3">
        {sortedList.map((todo, key) => (
          <ShowTodo list={list} setList={setList} todo={todo} key={key} />
        ))}
      </div>
    </div>
  );
}
