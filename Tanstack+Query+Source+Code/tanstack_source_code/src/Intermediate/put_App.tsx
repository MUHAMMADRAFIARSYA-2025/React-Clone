import { useMutation, useQueryClient } from "@tanstack/react-query";
import "./App.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const queryClient = useQueryClient();

  const [id, setId] = useState("");
  const [title, setTitle] = useState("");

  const updateTodo = useMutation({
    mutationFn: ({ id, title }: { id: number; title: string }) => {
      return axios.put(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        title,
        completed: false,
        userId: 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleUpdate = () => {
    const numericId = Number(id);

    if (!numericId || !title.trim()) return;

    updateTodo.mutate({ id: numericId, title });
    setId("");
    setTitle("");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Update todo</h2>
      <input
        type="number"
        placeholder="Todo ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ marginRight: "0.5rem" }}
      />
      <input
        placeholder="New title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={handleUpdate} disabled={updateTodo.isPending}>
        {updateTodo.isPending ? "Updating..." : "Update Todo"}
      </button>

      {updateTodo.isSuccess && (
        <div style={{ marginTop: "1rem", color: "green" }}>
          Todo updated successfully!
        </div>
      )}
      {updateTodo.isError && (
        <div style={{ marginTop: "1rem", color: "red" }}>
          {updateTodo.error.message}
        </div>
      )}
    </div>
  );
}

export default App;
