import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

const getTodos = async (): Promise<Todo[]> => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/todos?_limit=5");
  return response.data;
};

const addTodo = async (newTodo: { title: string }) => {
  return await axios.post("https://jsonplaceholder.typicode.com/todos", {
    ...newTodo,
    userId: 1,
    completed: false,
  });
};

const App = () => {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  // 🔁 GET todos
  const { data, isLoading } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  // 🧨 POST new todo
  const mutation = useMutation({
    mutationFn: addTodo,

    // ✅ Invalidate and refetch "todos" after mutation success
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleAdd = () => {
    if (!title) return;
    mutation.mutate({ title });
    setTitle("");
  };

  return (
    <div>
      <h2>Todo List</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
      />
      <button onClick={handleAdd} disabled={mutation.isPending}>
        Add
      </button>

      {mutation.isPending && <p>Adding...</p>}
      {mutation.isSuccess && <p style={{ color: "green" }}>✅ Added!</p>}
      {mutation.isError && <p style={{ color: "red" }}>❌ Failed to add</p>}

      {isLoading ? (
        <p>Loading todos...</p>
      ) : (
        <ul>
          {data?.map((todo) => (
            <li key={todo.id}>
              {todo.title} {todo.completed ? "✅" : "❌"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
