import { TableCell, TableHead, TableRow } from "@mui/material";

export const PostsTableHead = () => {
  return (
    <TableHead>
      <TableRow>
        <TableCell>ID</TableCell>
        <TableCell>Platform</TableCell>
        <TableCell width="40%">Text</TableCell>
        <TableCell>Status</TableCell>
        <TableCell>Tags</TableCell>
        <TableCell>Created</TableCell>
      </TableRow>
    </TableHead>
  );
};
