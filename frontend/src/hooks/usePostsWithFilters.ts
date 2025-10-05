import { API_CONFIG } from "../constants/posts";
import { usePostFilters } from "./usePostFilters";
import { usePosts } from "./usePosts";

export const usePostsWithFilters = () => {
  const usePostFiltersParams = usePostFilters();
  const usePostsParams = usePosts({
    ...usePostFiltersParams.filters,
    page: usePostFiltersParams.page,
    limit: API_CONFIG.DEFAULT_PAGE_SIZE,
  });
  return { ...usePostFiltersParams, ...usePostsParams };
};
