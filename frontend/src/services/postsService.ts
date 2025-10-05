import type {
  FetchPostsParams,
  Post,
  PostsResponse,
  TagParams,
  UpdateStatusParams,
} from "../types/posts";
import { httpService } from "./httpService";

export const postsService = {
  fetchPosts: async (params: FetchPostsParams): Promise<PostsResponse> => {
    const { page, limit, ...filters } = params;

    const response = await httpService.get<PostsResponse>("/posts", {
      params: {
        ...filters,
        offset: (page - 1) * limit,
        limit,
      },
    });

    return response.data;
  },

  updateStatus: async ({
    id,
    status,
  }: UpdateStatusParams): Promise<{ success: boolean; post: Post }> => {
    const response = await httpService.patch(`/posts/${id}/status`, { status });
    return response.data;
  },

  addTag: async ({
    id,
    tag,
  }: TagParams): Promise<{ success: boolean; post: Post }> => {
    const response = await httpService.post(`/posts/${id}/tags`, { tag });
    return response.data;
  },

  removeTag: async ({
    id,
    tag,
  }: TagParams): Promise<{ success: boolean; post: Post }> => {
    const response = await httpService.delete(`/posts/${id}/tags/${tag}`);
    return response.data;
  },
};
