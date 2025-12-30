import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// Create QueryClient instance
const queryClient = new QueryClient();

// Optional: global error handling via queryCache
queryClient.getQueryCache().subscribe((event) => {
  if (event?.type === "updated" && event.action.type === "failed") {
    const error = event.query.state.error;
    console.error("A query failed globally:", error);
  }
});

// Render the app
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
);