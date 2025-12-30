import { useQuery } from "@tanstack/react-query";
import "./App.css";
import {
    createPostQueryOptions,
    createTodoQueryOptions,
} from "./queryOptions/createTodoQueryOptions";
import type { Post, Todo } from "./types";

function App() {
  const {
    data: todos,
    isPending: isTodosLoading,
    isError: isTodosError,
    error: todosError,
  } = useQuery(createTodoQueryOptions());

  const {
    data: posts,
    isPending: isPostsLoading,
    isError: isPostsError,
    error: postsError,
  } = useQuery(createPostQueryOptions());

  if (isTodosLoading || isPostsLoading) return <p>Loading...</p>;

  if (isTodosError || isPostsError)
    return (
      <p style={{ color: "red" }}>
        {isTodosError && `Todos Error: ${todosError.message}`}
        <br />
        {isPostsError && `Posts Error: ${postsError.message}`}
      </p>
    );

  return (
    <div>
      <h2>Todos:</h2>
      <ul>
        {todos?.map((todo: Todo) => (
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
}

export default App;
