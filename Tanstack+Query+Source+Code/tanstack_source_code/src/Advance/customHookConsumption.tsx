import React, { useState } from "react";
import { useAddPost } from "./hooks/useAddPost";
import { useUsers } from "./hooks/useUsers";

const App = () => {
  const { data: users, isLoading } = useUsers();
  const { mutate: addPost, isPending, isSuccess } = useAddPost();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPost({ title, body, userId });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Create a Post</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
          />
        </div>
        <div>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Body"
          />
        </div>
        <div>
          <select
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value))}
          >
            {users?.map((user: any) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" disabled={isPending}>
          {isPending ? "Posting..." : "Post"}
        </button>
      </form>

      {isSuccess && (
        <p style={{ color: "green" }}>Post submitted successfully!</p>
      )}

      <hr />
      <h3>Users</h3>
      {isLoading ? (
        <p>Loading users...</p>
      ) : (
        <ul>
          {users?.map((user: any) => (
            <li key={user.id}>
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
