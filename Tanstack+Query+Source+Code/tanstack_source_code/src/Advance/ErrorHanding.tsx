import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "./App.css";
import { ErrorBoundary } from "react-error-boundary";

const getPosts = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  return response.data;
};

const ErrorFallback = ({ error }: { error: Error }) => {
  return (
    <div>
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
    </div>
  );
};

function App() {
  const {
    data: posts,
    error,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    retry: 1, // Retry once on failure
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return (
      <div>
        Error: {error instanceof Error ? error.message : "An error occurred"}
      </div>
    );
  }
  return (
    <div>
      <h1>Post Viewers</h1>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        {JSON.stringify(posts)}
      </ErrorBoundary>
    </div>
  );
}

export default App;
