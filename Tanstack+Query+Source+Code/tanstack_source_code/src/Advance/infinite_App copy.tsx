import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { Fragment } from "react";
import type { Post } from "./types";

const getPostsInfinite = async ({ pageParam = 0 }) => {
  const limit = 10;
  const response = await axios(
    `https://jsonplaceholder.typicode.com/posts?_start=${pageParam}&_limit=${limit}`
  );
  return response.data;
};

const App = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["infinitePosts"],
    queryFn: getPostsInfinite,
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const limit = 10;
      if (lastPage.length === limit) {
        return allPages.length * limit;
      }

      return undefined;
    },
  });

  if (isPending) return <div>Loading posts...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Infinite Posts</h1>

      {data.pages.map((page, i) => (
        <Fragment key={i}>
          {page.map((post: Post) => (
            <div
              key={post.id}
              style={{
                border: "1px solid #ccc",
                margin: "10px 0",
                padding: "10px",
              }}
            >
              <strong>
                {post.id}. {post.title}
              </strong>
              <p>{post.body}</p>
            </div>
          ))}
        </Fragment>
      ))}

      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
        style={{ padding: "10px 20px", fontSize: "1em", cursor: "pointer" }}
      >
        {isFetchingNextPage
          ? "Loading more..."
          : hasNextPage
          ? "Load More"
          : "Nothing more to load"}
      </button>

      <div style={{ marginTop: "20px", fontSize: "0.8em", color: "#666" }}>
        <p>Has Next Page: {hasNextPage ? "Yes" : "No"}</p>
        <p>Is Fetching Next Page: {isFetchingNextPage ? "Yes" : "No"}</p>
        <p>Total Pages Fetched: {data.pages.length}</p>
        <p>
          Total Posts: {data.pages.reduce((acc, page) => acc + page.length, 0)}
        </p>
      </div>
    </div>
  );
};

export default App;
