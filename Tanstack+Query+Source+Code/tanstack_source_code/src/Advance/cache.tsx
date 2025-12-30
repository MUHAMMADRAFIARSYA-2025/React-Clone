import { useQuery } from "@tanstack/react-query";
import axios from "axios";

//manual refetch example

type Todo = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
  };

const App = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch, // 👈 Manual refetch function
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,

    // ✅ Data is considered fresh for 5 minutes
    staleTime: 5 * 60 * 1000,

    // ✅ Data stays in cache for 30 minutes after unused
    gcTime: 30 * 60 * 1000, // (Same as old `cacheTime`)

    // ✅ Background refetching on window focus or network reconnect
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p style={{ color: "red" }}>Error: {error.message}</p>;

  return (
    <div>
      <h2>Todos:</h2>
      <button onClick={() => refetch()} style={{ marginBottom: "1rem" }}>
        🔄 Manual Refetch
      </button>
      <ul>
        {data?.map((todo) => (
          <li key={todo.id}>
            {todo.title} {todo.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </div>
  );
};

const getTodos = async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/todos");
  return response.data;
};

export default App;
