// hooks/useAddPost.ts
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const addPost = async (postData: {
  title: string;
  body: string;
  userId: number;
}) => {
  const res = await axios.post(
    "https://jsonplaceholder.typicode.com/posts",
    postData
  );
  return res.data;
};

export const useAddPost = () => {
  return useMutation({ mutationFn: addPost });
};
