import { parseAsString, parseAsInteger, useQueryStates } from "nuqs";
import type { PostsFiltersType } from "../types/posts";

interface PostFiltersWithPage extends PostsFiltersType {
  page: number;
}

const postFiltersParsers = {
  status: parseAsString.withDefault(""),
  platform: parseAsString.withDefault(""),
  tag: parseAsString.withDefault(""),
  search: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
} as const;

export const usePostFilters = () => {
  const [allFilters, setAllFilters] = useQueryStates(postFiltersParsers, {
    history: "push",
    clearOnDefault: true,
  });

  const { page, ...filters } = allFilters;

  const setFilters = (updates: Partial<PostsFiltersType>) => {
    return setAllFilters({ ...updates, page: 1 });
  };

  const setPage = (newPage: number) => {
    return setAllFilters({ page: newPage });
  };

  return {
    filters: filters as PostsFiltersType,
    setFilters,
    page,
    setPage,
    setAllFilters: (updates: Partial<PostFiltersWithPage>) =>
      setAllFilters(updates),
  };
};
