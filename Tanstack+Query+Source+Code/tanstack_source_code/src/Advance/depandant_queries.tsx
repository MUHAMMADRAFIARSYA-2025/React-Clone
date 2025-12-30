import {
    useQuery
} from '@tanstack/react-query';
import axios from 'axios';



// --- API Functions ---

const getTodos = async () => {
  const response = await axios('https://jsonplaceholder.typicode.com/todos');
  return response.data;
};

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

const getUser = async (userId: number): Promise<User> => {
    const response = await axios<User>(`https://jsonplaceholder.typicode.com/users/${userId}`);
    return response.data;
};



function TodosAndUser() {
  // 1. Fetch Todos
  const { data: todos, isPending: todosPending, error: todosError } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  });

  // Determine the userId for the dependent query.
  // We'll use the userId of the first todo if todos exist.
  const firstTodoUserId = todos?.[0]?.userId;

  // 2. Fetch User based on the first todo's userId
  const {
    data: user,
    isPending: userPending,
    error: userError,
  } = useQuery({
    queryKey: ['user', firstTodoUserId], // Query key should reflect the dependency
    queryFn: () => getUser(firstTodoUserId),
    enabled: !!firstTodoUserId, // This is the key for dependent queries!
  });

  if (todosPending) return <div>Loading todos...</div>;
  if (todosError) return <div>Error loading todos: {todosError.message}</div>;

  return (
    <div>
      <h1>Todos:</h1>
      {todos && todos.length > 0 ? (
        <>
          <pre>{JSON.stringify(todos.slice(0, 3), null, 2)}</pre> {/* Display first 3 todos for brevity */}

          <h2>Details for the first todo's user (ID: {firstTodoUserId}):</h2>
          {userPending ? (
            <div>Loading user details...</div>
          ) : userError ? (
            <div>Error loading user: {userError.message}</div>
          ) : user ? (
            <pre>{JSON.stringify(user, null, 2)}</pre>
          ) : (
            <div>No user data available (perhaps no todos or first todo has no userId).</div>
          )}
        </>
      ) : (
        <div>No todos found.</div>
      )}
    </div>
  );
}

export default TodosAndUser;