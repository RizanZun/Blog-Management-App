import axios from "axios";
import type { Post } from "../types/Post";

const APP_ID = "4DC1B88F-711B-4291-A7D3-E73F4878B2FB";
const REST_KEY = "4E36E0EB-A7F3-437F-A3EE-620DB08FD2E3";

const api = axios.create({
  baseURL: `https://api.backendless.com/${APP_ID}/${REST_KEY}/data`,
});

export const getPosts = async (): Promise<Post[]> => {
  const res = await api.get<Post[]>("/Posts");
  return res.data;
};

export const getPostById = async (id: string): Promise<Post> => {
  const res = await api.get<Post>(`/Posts/${id}`);
  return res.data;
};

export const createPost = async (data: Post): Promise<Post> => {
  const res = await api.post<Post>("/Posts", data);
  return res.data;
};

export const updatePost = async (
  id: string,
  data: Partial<Post>
): Promise<Post> => {
  const res = await api.put<Post>(`/Posts/${id}`, data);
  return res.data;
};

export const deletePost = async (id: string): Promise<void> => {
  await api.delete(`/Posts/${id}`);
};