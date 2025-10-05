import { Box, Pagination, Typography } from "@mui/material";
import { API_CONFIG } from "../../constants/posts";
import { usePostsWithFilters } from "../../hooks";

export const PostsPageFooter = () => {
  const { data, page, setPage } = usePostsWithFilters();

  const handlePageChange = (newPage: number) => setPage(newPage);
  if (data) {
    return (
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mt={3}
      >
        <Typography variant="body2" color="text.secondary">
          Showing {data.posts.length} of {data.total} posts
        </Typography>
        <Pagination
          count={Math.ceil(data.total / API_CONFIG.DEFAULT_PAGE_SIZE)}
          page={page}
          onChange={(_, value) => handlePageChange(value)}
          color="primary"
          showFirstButton
          showLastButton
        />
      </Box>
    );
  }
};
