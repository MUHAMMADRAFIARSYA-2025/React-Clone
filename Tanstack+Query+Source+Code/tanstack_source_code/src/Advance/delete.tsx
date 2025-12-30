import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const AppDelete = () => {
  const queryClient = useQueryClient();

  const [id, setId] = useState("");

  const deleteTodo = useMutation({
    mutationFn: (id: number) =>
      axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`),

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
      <h2>Delete Todo</h2>
      <input
        type="number"
        placeholder="Todo ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={handleDelete} disabled={deleteTodo.isPending}>
        {deleteTodo.isPending ? "Deleting..." : "Delete"}
      </button>

      {deleteTodo.isSuccess && <p style={{ color: "green" }}>✅ Deleted!</p>}
      {deleteTodo.isError && <p style={{ color: "red" }}>❌ Failed to delete</p>}
    </div>
  );
};

export default AppDelete;
