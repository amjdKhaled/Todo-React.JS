import * as React from "react";
import { v4 as uuidv4 } from "uuid";
import Todolist from "./componenets/Todolist";
import { TodoContexts } from "./context/TodoContext";
import { useState } from "react";

const todoGroup = [
  {
    title: "amjd khaled",
    id: uuidv4(),
    isCompleted: false,
    details: "pray 5 times in moasck",
  },
  {
    title: "ahmed",
    id: uuidv4(),
    isCompleted: false,
    details: "fight everyone",
  },
  {
    title: "bobo",
    id: uuidv4(),
    isCompleted: false,
    details: "say hi to every one",
  },
];

function App() {
  const [todo, setTodo] = useState(todoGroup);

  return (
    <>
      <TodoContexts.Provider value={{ todo, setTodo }}>
        <Todolist />
      </TodoContexts.Provider>
    </>
  );
}

export default App;
