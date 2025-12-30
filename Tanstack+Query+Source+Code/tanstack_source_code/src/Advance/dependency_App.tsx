import { useQuery } from "@tanstack/react-query";
import {
  createSinglePostQueryOptions,
  createUserQueryOptions,
} from "./queryOptions/createTodoQueryOptions";

// Create createTodoQueryOptions function
// typecasting is not required here

const App = () => {
  const { data: users } = useQuery(createUserQueryOptions());

  const randomUserId = Math.floor(Math.random() * (users?.length || 0));

  const { data: posts } = useQuery({
    ...createSinglePostQueryOptions(randomUserId),
    enabled: !!users,
  });

  //   const { data: posts } = useSuspenseQuery(
  //     createSinglePostQueryOptions(randomUserId)
  //   );

  return (
    <div>
      <h2>Posts</h2>
      <ul>{JSON.stringify(posts)}</ul>
    </div>
  );
};

export default App;
