import React, { useState } from "react";
import { Box, CircularProgress, Container } from "@mui/material";
import {
  AddTagDialog,
  ErrorMessage,
  PostsFilters,
  PostsTable,
  PostsPageFooter,
} from "../../components";
import { usePostsWithFilters } from "../../hooks";

export const PostsPage: React.FC = () => {
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const { data, isLoading, error } = usePostsWithFilters();

  const areTherePosts = data && data.total > 0;
  const handleCloseTagDialog = () => setSelectedPostId(null);

  if (error) {
    <ErrorMessage />;
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <PostsFilters />
      {isLoading ? (
        <Box display="flex" justifyContent="center" p={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <PostsTable setSelectedPostId={setSelectedPostId} />
          {areTherePosts && <PostsPageFooter />}
        </>
      )}

      <AddTagDialog
        open={!!selectedPostId}
        postId={selectedPostId}
        onClose={handleCloseTagDialog}
      />
    </Container>
  );
};
