import { useQueries } from "@tanstack/react-query";
import {
  createPostQueryOptions,
  createTodoQueryOptions,
} from "./queryOptions/createTodoQueryOptions";
import type { Post } from "./types";

const App = () => {
  const [{ data: todos }, { data: posts }] = useQueries({
    queries: [createTodoQueryOptions(), createPostQueryOptions()],
  });

  return (
    <div>
      <h2>Todos:</h2>
      <ul>
        {todos?.map((todo) => (
          <li key={todo.id}>
            {todo.title} {todo.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>

      <h2>Posts:</h2>
      <ul>
        {posts?.map((post: Post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;
