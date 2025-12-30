import { useMutation, useQueryClient } from "@tanstack/react-query";
import "./App.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const queryClient = useQueryClient();

  const [id, setId] = useState("");

  const deleteTodo = useMutation({
    mutationFn: (id: number) => {
      return axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleDelete = () => {
    const numericId = Number(id);

    if (!numericId) return;

    deleteTodo.mutate(numericId);
    setId("");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Delete todo</h2>
      <input
        type="number"
        placeholder="Todo ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={handleDelete} disabled={deleteTodo.isPending}>
        {deleteTodo.isPending ? "Deleting..." : "Delete Todo"}
      </button>

      {deleteTodo.isSuccess && (
        <div style={{ marginTop: "1rem", color: "green" }}>
          Todo deleted successfully!
        </div>
      )}
      {deleteTodo.isError && (
        <div style={{ marginTop: "1rem", color: "red" }}>
          {deleteTodo.error.message}
        </div>
      )}
    </div>
  );
}

export default App;
