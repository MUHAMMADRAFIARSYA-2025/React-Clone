import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const AppPut = () => {
  const queryClient = useQueryClient();

  const [id, setId] = useState("");
  const [title, setTitle] = useState("");

  const updateTodo = useMutation({
    mutationFn: ({ id, title }: { id: number; title: string }) =>
      axios.put(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        title,
        completed: false,
        userId: 1,
      }),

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
      <h2>Update Todo</h2>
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
        {updateTodo.isPending ? "Updating..." : "Update"}
      </button>

      {updateTodo.isSuccess && <p style={{ color: "green" }}>✅ Updated!</p>}
      {updateTodo.isError && <p style={{ color: "red" }}>❌ Failed to update</p>}
    </div>
  );
};

export default AppPut;
