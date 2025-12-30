import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { Fragment } from "react";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

// --- API Function ---
// This function will be called repeatedly by useInfiniteQuery,
// receiving `pageParam` which helps determine the start of the next batch.
const getPostsInfinite = async ({ pageParam = 0 }) => {
  const limit = 10; // Number of posts per "page"
  const response = await axios(
    `https://jsonplaceholder.typicode.com/posts?_start=${pageParam}&_limit=${limit}`
  );
  return response.data;
};

// --- React Component ---
function App() {
  const {
    data, // Contains an array of pages, where each page is an array of posts
    fetchNextPage, // Function to load the next batch of data
    hasNextPage, // Boolean indicating if there are more pages to load
    isFetchingNextPage, // Boolean indicating if the next batch is currently being fetched
    isPending, // Initial loading state
    isError, // Error state
    error, // Error object
  } = useInfiniteQuery({
    queryKey: ["infinitePosts"],
    queryFn: getPostsInfinite,
    initialPageParam: 0, // The initial 'pageParam' for the first fetch (our _start value)
    // This function tells TanStack Query how to get the 'pageParam' for the next fetch.
    // `lastPage` is the data returned by the *last successful* `queryFn` call.
    // `allPages` is an array of all previously fetched pages.
    getNextPageParam: (lastPage, allPages) => {
      const limit = 10; // Must match the limit used in getPostsInfinite
      if (lastPage.length === limit) {
        // If the last page returned a full 'limit' of items, there might be more.
        // The next 'start' parameter will be the total number of items fetched so far.
        return allPages.length * limit;
      }
      // If the last page returned fewer than 'limit' items, it means we've reached the end.
      return undefined; // Returning undefined signifies no more pages.
    },
    // Optional: for pre-fetching or backward pagination
    // getPreviousPageParam: (firstPage, allPages) => { /* ... */ },
  });

  if (isPending) return <div>Loading posts...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Infinite Posts</h1>

      {/* Render all pages' data */}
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

      {/* "Load More" button */}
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

      {/* Optional: Current state for debugging */}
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
}

export default App;
