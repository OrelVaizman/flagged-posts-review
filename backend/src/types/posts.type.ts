export type Status =
  | "FLAGGED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "REJECTED"
  | "DISMISSED";
export type Platform =
  | "twitter"
  | "facebook"
  | "tiktok"
  | "instagram"
  | "reddit"
  | "telegram";

export interface Post {
  id: number;
  platform: Platform;
  text: string;
  status: Status;
  tags: string[];
  created_at: string;
}

export interface PostFilters {
  status?: Status;
  platform?: Platform;
  tag?: string;
  search?: string;
}

export interface PaginationParams {
  offset: number;
  limit: number;
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  page: number;
  limit: number;
}

export const VALID_STATUSES: Status[] = [
  "FLAGGED",
  "UNDER_REVIEW",
  "APPROVED",
  "REJECTED",
  "DISMISSED",
];
export const VALID_PLATFORMS: Platform[] = [
  "twitter",
  "facebook",
  "tiktok",
  "instagram",
  "reddit",
  "telegram",
];
