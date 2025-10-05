import type { PostsFiltersType } from "../types/posts";

export const POST_STATUSES = {
  FLAGGED: "FLAGGED",
  UNDER_REVIEW: "UNDER_REVIEW",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  DISMISSED: "DISMISSED",
} as const;

export type PostStatus = (typeof POST_STATUSES)[keyof typeof POST_STATUSES];

export const PLATFORMS = {
  TWITTER: "twitter",
  FACEBOOK: "facebook",
  TIKTOK: "tiktok",
  INSTAGRAM: "instagram",
  REDDIT: "reddit",
  TELEGRAM: "telegram",
} as const;

export type Platform = (typeof PLATFORMS)[keyof typeof PLATFORMS];

export const STATUS_LABELS: Record<PostStatus, string> = {
  [POST_STATUSES.FLAGGED]: "Flagged",
  [POST_STATUSES.UNDER_REVIEW]: "Under Review",
  [POST_STATUSES.APPROVED]: "Approved",
  [POST_STATUSES.REJECTED]: "Rejected",
  [POST_STATUSES.DISMISSED]: "Dismissed",
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  [PLATFORMS.TWITTER]: "Twitter",
  [PLATFORMS.FACEBOOK]: "Facebook",
  [PLATFORMS.TIKTOK]: "TikTok",
  [PLATFORMS.INSTAGRAM]: "Instagram",
  [PLATFORMS.REDDIT]: "Reddit",
  [PLATFORMS.TELEGRAM]: "Telegram",
};

export const ALL_STATUSES = Object.values(POST_STATUSES);

export const ALL_PLATFORMS = Object.values(PLATFORMS);

export const API_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;

export const FILTER_INPUTS = [
  {
    key: "search" as keyof PostsFiltersType,
    label: "Search",
    type: "text",
    placeholder: "Search in text...",
  },
  {
    key: "status" as keyof PostsFiltersType,
    label: "Status",
    type: "select",
    options: ALL_STATUSES,
    getLabel: (value: string) =>
      STATUS_LABELS[value as keyof typeof STATUS_LABELS],
  },
  {
    key: "platform" as keyof PostsFiltersType,
    label: "Platform",
    type: "select",
    options: ALL_PLATFORMS,
    getLabel: (value: string) =>
      PLATFORM_LABELS[value as keyof typeof PLATFORM_LABELS],
  },
  {
    key: "tag" as keyof PostsFiltersType,
    label: "Filter by Tag",
    type: "text",
    placeholder: "e.g. politics",
  },
] as const;

export const FILTER_CONFIG: Record<
  keyof PostsFiltersType,
  {
    label: string;
    formatValue?: (value: string) => string;
  }
> = {
  status: {
    label: "Status",
    formatValue: (value) =>
      STATUS_LABELS[value as keyof typeof STATUS_LABELS] || value,
  },
  platform: {
    label: "Platform",
    formatValue: (value) =>
      PLATFORM_LABELS[value as keyof typeof PLATFORM_LABELS] || value,
  },
  tag: {
    label: "Tag",
  },
  search: {
    label: "Search",
    formatValue: (value) => `"${value}"`,
  },
};
