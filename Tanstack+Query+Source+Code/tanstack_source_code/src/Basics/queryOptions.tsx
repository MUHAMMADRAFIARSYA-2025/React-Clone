import { useQuery } from "@tanstack/react-query";
import "./App.css";
import {
  createPostQueryOptions,
  createTodoQueryOptions,
} from "./queryOptions/createQueryOptions";
import type { Post, Todo } from "./types";

// 1. setup the queryclient
// 2. setup the queryclientprovider

function App() {
  const {
    data: todos,
    error: todoErrors,
    isSuccess: todoSuccess,
  } = useQuery(createTodoQueryOptions());

  const {
    data: posts,
    error: postErrors,
    isSuccess: postSuccess,
    isFetching: isFetchingPosts,
    refetch: refetchPosts,
  } = useQuery(createPostQueryOptions());

  return (
    <>
      <h1>{todoSuccess && <p>Data fetched successfully!</p>}</h1>
      <ul>
        {todoSuccess &&
          todos.map((todo: Todo) => <li key={todo.id}>{todo.title}</li>)}
        {todoErrors && <p>{todoErrors.message}</p>}
      </ul>
      <h1>{postSuccess && <p>Post fetched successfully!</p>}</h1>
      <button onClick={() => refetchPosts()} disabled={isFetchingPosts}>
        Manually Refetch
      </button>
      {isFetchingPosts && <p>Loading posts...</p>}

      <ul>
        {postSuccess &&
          posts.map((post: Post) => <li key={post.id}>{post.title}</li>)}
        {postErrors && <p>{postErrors.message}</p>}
      </ul>
    </>
  );
}

export default App;
