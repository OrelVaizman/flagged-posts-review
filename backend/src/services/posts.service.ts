import fs from "fs";
import path from "path";
import {
  PaginationParams,
  Post,
  PostFilters,
  PostsResponse,
  Status,
} from "../types/posts.type";

let posts: Post[] = [];

const loadPosts = (): void => {
  try {
    const dataPath = path.join(__dirname, "../mock-posts.json");
    const data = fs.readFileSync(dataPath, "utf-8");
    posts = JSON.parse(data);
    console.log(`Loaded ${posts.length} posts`);
  } catch (error) {
    console.error("Error loading posts:", error);
    posts = [];
  }
};

const matchesFilters = (post: Post, filters: PostFilters): boolean => {
  const checks = [
    !filters.status || post.status === filters.status,
    !filters.platform || post.platform === filters.platform,
    !filters.tag || post.tags.includes(filters.tag),
    !filters.search ||
      post.text.toLowerCase().includes(filters.search.toLowerCase()),
  ];

  return checks.every(Boolean);
};

export const getPosts = (
  filters: PostFilters,
  pagination: PaginationParams
): PostsResponse => {
  const filtered = posts.filter((post) => matchesFilters(post, filters));

  const total = filtered.length;
  const paginatedPosts = filtered.slice(
    pagination.offset,
    pagination.offset + pagination.limit
  );

  return {
    posts: paginatedPosts,
    total,
    page: Math.floor(pagination.offset / pagination.limit) + 1,
    limit: pagination.limit,
  };
};

export const updatePostStatus = (id: number, status: Status): Post | null => {
  const post = posts.find((p) => p.id === id);
  if (!post) return null;

  post.status = status;
  return post;
};

export const addTag = (id: number, tag: string): Post | null => {
  const post = posts.find((p) => p.id === id);
  if (!post) return null;

  const normalizedTag = tag.toLowerCase().trim();

  if (post.tags.includes(normalizedTag)) {
    throw new Error("Tag already exists");
  }

  post.tags.push(normalizedTag);
  return post;
};

export const removeTag = (id: number, tag: string): Post | null => {
  const post = posts.find((p) => p.id === id);
  if (!post) return null;

  const tagIndex = post.tags.indexOf(tag);
  if (tagIndex === -1) {
    throw new Error("Tag not found");
  }

  post.tags.splice(tagIndex, 1);
  return post;
};

// Initialize on module load
loadPosts();
