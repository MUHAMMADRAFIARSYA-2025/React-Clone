import {
    useQuery
} from '@tanstack/react-query';
import axios from 'axios';
import { useState } from 'react';

// Define the Post type based on the API response structure
type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

// --- API Function ---
// This function now accepts 'page' and 'limit' as arguments
const getPosts = async (page = 1, limit = 10) => {
  const response = await axios(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`
  );
  return response.data;
};

// --- React Component ---
function App() {
  // We'll manage the current page state here
  const [page, setPage] = useState(1);
  const postsPerPage = 10; // Let's set a fixed limit for this example

  // Use useQuery with 'page' in the queryKey
  const {
    data: posts,
    isPending,
    isError,
    error,
    isFetching, // To show fetching state for smoother UX
    isPlaceholderData, // To know if we're showing old data
  } = useQuery({
    // The queryKey now includes 'page' and 'postsPerPage' so TanStack Query knows
    // to refetch when these values change.
    queryKey: ['posts', page, postsPerPage],
    // The queryFn now receives the parameters directly.
    queryFn: () => getPosts(page, postsPerPage),
    // placeholderData (previously keepPreviousData in v4)
    // keeps the previous successful data while new data is being fetched.
    // This provides a smoother transition when navigating between pages.
    placeholderData: (previousData) => previousData, // Pass previous data
  });

  const handleNextPage = () => {
    // Only go to the next page if there were results on the current page.
    // A more robust solution might check total count from headers if API provides it.
    if (posts && posts.length === postsPerPage) {
      setPage((oldPage) => oldPage + 1);
    }
  };

  const handlePreviousPage = () => {
    setPage((oldPage) => Math.max(oldPage - 1, 1)); // Ensure page doesn't go below 1
  };

  if (isPending) return <div>Loading posts...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Posts (Page: {page})</h1>

      {isFetching && isPlaceholderData && <div>Loading new page...</div>} {/* Indicate fetching new data */}

      <ul>
        {posts.map((post: Post) => (
          <li key={post.id}>
            <strong>{post.id}. {post.title}</strong>
            <p>{post.body.substring(0, 100)}...</p>
          </li>
        ))}
      </ul>

      <button onClick={handlePreviousPage} disabled={page === 1 || isFetching}>
        Previous Page
      </button>
      <button
        onClick={handleNextPage}
        // Disable "Next" if we didn't get a full page of posts (implying no more pages)
        // or if we are currently fetching.
        disabled={ (posts && posts.length < postsPerPage) || isFetching}
      >
        Next Page
      </button>

      {/* Optional: Show current state for debugging */}
      <div style={{ marginTop: '20px', fontSize: '0.8em', color: '#666' }}>
        <p>Is Fetching: {isFetching ? 'Yes' : 'No'}</p>
        <p>Is Placeholder Data: {isPlaceholderData ? 'Yes' : 'No'}</p>
      </div>
    </div>
  );
}

export default App;