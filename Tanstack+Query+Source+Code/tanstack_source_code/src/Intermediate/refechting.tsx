import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { User } from "./types";

const fetchUsers = async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/users");
  return res.data;
};

const UserList = () => {
  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
    isStale,
  } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: 5000, // 5 seconds - After that, it becomes stale
    refetchInterval: 10000, // Refetch in background every 10s (if window is focused)
    refetchOnWindowFocus: true, // Default true
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>User List</h2>

      <button onClick={() => refetch()} disabled={isFetching}>
        🔄 Manually Refetch
      </button>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Failed to fetch users.</p>}
      {isFetching && !isLoading && <p>Fetching in background...</p>}

      <ul>
        {data?.map((user: User) => (
          <li key={user.id}>
            <strong>{user.name}</strong> ({user.email})
          </li>
        ))}
      </ul>

      <p style={{ fontStyle: "italic", fontSize: 12 }}>
        {isStale ? "Data is stale" : "Data is fresh"}
      </p>
    </div>
  );
};

export default UserList;
