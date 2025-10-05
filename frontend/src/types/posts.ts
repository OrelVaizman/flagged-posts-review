import type { PostStatus, Platform } from "../constants/posts";

export interface Post {
  id: number;
  platform: Platform;
  text: string;
  status: PostStatus;
  tags: string[];
  created_at: string;
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  page: number;
  limit: number;
}

export interface PostsFiltersType {
  status?: PostStatus | "";
  platform?: Platform | "";
  tag?: string;
  search?: string;
}

export type FetchPostsParams = PostsFiltersType & {
  page: number;
  limit: number;
};

export interface UpdateStatusParams {
  id: number;
  status: PostStatus;
}

export interface TagParams {
  id: number;
  tag: string;
}
