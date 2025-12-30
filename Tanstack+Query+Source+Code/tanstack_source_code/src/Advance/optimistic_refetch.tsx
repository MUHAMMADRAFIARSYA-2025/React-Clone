import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

const getTodos = async (): Promise<Todo[]> => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/todos?_limit=5");
  return res.data;
};

const deleteTodo = async (id: number) => {
  await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
};

export default function App() {
  const queryClient = useQueryClient();

  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const mutation = useMutation({
    mutationFn: deleteTodo,

    // ✅ Optimistic update
    onMutate: async (id: number) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      // Snapshot the previous state
      const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);

      // Optimistically update
      queryClient.setQueryData<Todo[]>(["todos"], (old = []) =>
        old.filter((todo) => todo.id !== id)
      );

      // Return rollback context
      return { previousTodos };
    },

    // ❌ Rollback on error
    onError: (err, id, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(["todos"], context.previousTodos);
      }
    },

    // ✅ Refetch after success or error
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Todos</h2>
      <ul>
        {todos?.map((todo) => (
          <li key={todo.id}>
            {todo.title}{" "}
            <button onClick={() => mutation.mutate(todo.id)}>❌ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
