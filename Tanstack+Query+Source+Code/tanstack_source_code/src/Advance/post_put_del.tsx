import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const App = () => {
  const queryClient = useQueryClient(); // 👈 to refetch todos after mutation

  const [title, setTitle] = useState("");

  // ✅ Mutation for POST request
  const mutation = useMutation({
    mutationFn: (newTodo: { title: string }) =>
      axios.post("https://jsonplaceholder.typicode.com/todos", {
        ...newTodo,
        userId: 1,
        completed: false,
      }),

    // ✅ On success, refetch the todos query
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleAdd = () => {
    mutation.mutate({ title }); // trigger POST
    setTitle(""); // reset input
  };

  return (
    <div>
      <h2>Add Todo</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Todo title"
      />
      <button onClick={handleAdd} disabled={mutation.isPending}>
        Add
      </button>

      {mutation.isSuccess && <p style={{ color: "green" }}>✅ Added!</p>}
      {mutation.isError && <p style={{ color: "red" }}>❌ Failed to add</p>}
    </div>
  );
};

export default App;

// const updateTodo = useMutation({
//  mutationFn: (updatedTodo: Todo) =>
//    axios.put(`https://jsonplaceholder.typicode.com/todos/${updatedTodo.id}`, updatedTodo),
// });

// const deleteTodo = useMutation({
//   mutationFn: (id: number) =>
//     axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`),
// });
