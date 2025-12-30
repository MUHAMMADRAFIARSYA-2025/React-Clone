import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import "./App.css";
import { useState } from "react";
import axios from "axios";
import type { Todo } from "./types";

const getTodos = async (): Promise<Todo[]> => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );
  return response.data;
};

const addTodo = async (newTodo: { title: string }) => {
  return await axios.post("https://jsonplaceholder.typicode.com/todos", {
    ...newTodo,
    userId: 1,
    completed: false,
  });
};

function App() {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");

  const { data, isPending } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const mutateTodos = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleadd = () => {
    if (!title) return;
    mutateTodos.mutate({ title });
    setTitle("");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Todo List</h2>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new todo"
      />
      <button onClick={handleadd} disabled={isPending || !title}>
        Add
      </button>
      {mutateTodos.isPending && <p>Adding todo...</p>}
      {mutateTodos.isSuccess && <p>Todo Added...</p>}
      {mutateTodos.isError && <p>Fail to add...</p>}

      {isPending ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {data?.map((todo) => (
            <li key={todo.id}>
              {todo.title} - {todo.completed ? "Completed" : "Pending"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
