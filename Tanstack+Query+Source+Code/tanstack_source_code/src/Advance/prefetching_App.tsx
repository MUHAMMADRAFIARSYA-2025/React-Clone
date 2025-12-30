import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { User } from "./types";

const fetchUsers = async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/users");
  return res.data;
};

const fetchUserById = async (id: number) => {
  const res = await axios.get(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  return res.data;
};

const App = () => {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const handleMouseEnter = (id: number) => {
    queryClient.prefetchQuery({
      queryKey: ["user", id],
      queryFn: () => fetchUserById(id),
      staleTime: 60 * 1000,
    });
  };

  const { data: selectedUser } = useQuery({
    queryKey: ["user", selectedUserId],
    queryFn: () =>
      selectedUserId ? fetchUserById(selectedUserId) : Promise.resolve(null),
    enabled: !!selectedUserId,
  });

  if (isLoading) return <p>Loading users...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users</h1>
      <ul>
        {users.map((user: User) => (
          <li
            key={user.id}
            onMouseEnter={() => handleMouseEnter(user.id)}
            onClick={() => setSelectedUserId(user.id)}
            style={{ cursor: "pointer", marginBottom: "8px" }}
          >
            {user.name}
          </li>
        ))}
      </ul>

      {selectedUser && (
        <div style={{ marginTop: "20px" }}>
          <h2>{selectedUser.name}</h2>
          <p>Email: {selectedUser.email}</p>
          <p>Phone: {selectedUser.phone}</p>
          <p>Website: {selectedUser.website}</p>
        </div>
      )}
    </div>
  );
};

export default App;
