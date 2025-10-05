import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { postsService } from "../services/postsService";
import type { FetchPostsParams } from "../types/posts";

// Query Keys
export const postKeys = {
  all: ["posts"] as const,
  lists: () => [...postKeys.all, "list"] as const,
  list: (filters: Partial<FetchPostsParams>) =>
    [...postKeys.lists(), filters] as const,
};

export const usePosts = (params: FetchPostsParams) => {
  return useQuery({
    queryKey: postKeys.list(params),
    queryFn: () => postsService.fetchPosts(params),
    staleTime: 30000,
    gcTime: 5 * 60 * 1000,
  });
};

export const useUpdatePostStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postsService.updateStatus,
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: postKeys.lists() });
      const previousQueries = queryClient.getQueriesData({
        queryKey: postKeys.lists(),
      });

      queryClient.setQueriesData({ queryKey: postKeys.lists() }, (old: any) => {
        if (!old?.posts) return old;
        return {
          ...old,
          posts: old.posts.map((post: any) =>
            post.id === id ? { ...post, status } : post
          ),
        };
      });

      return { previousQueries };
    },
    onError: (_, __, context) => {
      if (context?.previousQueries) {
        context.previousQueries.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() });
    },
  });
};

export const useAddTag = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postsService.addTag,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() });
    },
  });
};

export const useRemoveTag = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postsService.removeTag,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.lists() });
    },
  });
};
