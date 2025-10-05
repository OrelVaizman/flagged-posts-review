import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import { PostsTableRow } from "./PostsTableRow/PostsTableRow";
import { PostsTableHead } from "./PostsTableHead/PostsTableHead";
import { PostsTableLoader } from "./PostsTableLoader/PostsTableLoader";
import { usePostsWithFilters } from "../../hooks";

interface PostsTableProps {
  setSelectedPostId: React.Dispatch<React.SetStateAction<number | null>>;
}
export const PostsTable: React.FC<PostsTableProps> = ({
  setSelectedPostId,
}) => {
  const { data, isFetching } = usePostsWithFilters();

  return (
    <TableContainer component={Paper} sx={{ position: "relative" }}>
      {isFetching && <PostsTableLoader />}
      <Table>
        <PostsTableHead />

        <TableBody>
          {data?.posts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                <Typography color="text.secondary">
                  No posts found matching your filters
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            data?.posts.map((post) => (
              <PostsTableRow
                key={post.id}
                post={post}
                onOpenTagDialog={setSelectedPostId}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
