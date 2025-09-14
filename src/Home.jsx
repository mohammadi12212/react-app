import { useState } from "react";
import Form from "./companents/Form";
import ShowTodo from "./companents/ShowTodo";

export default function Home() {
  const [list, setList] = useState([]);
  return (
    <>
      <div className="max-w-6xl w-full">
        <Form list={list} setL={setList} />
        <div>
          {list.map((li, key) => (
            <ShowTodo list={list} setList={setList} todo={li} key={key} />
          ))}
        </div>
      </div>
    </>
  );
}
