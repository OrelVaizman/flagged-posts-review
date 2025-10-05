import React from "react";
import {
  TableCell,
  TableRow,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Box,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { Add as AddIcon, Delete as DeleteIcon } from "@mui/icons-material";
import {
  ALL_STATUSES,
  STATUS_LABELS,
  PLATFORM_LABELS,
  type PostStatus,
} from "../../../constants/posts";
import { useRemoveTag, useUpdatePostStatus } from "../../../hooks/usePosts";
import type { Post } from "../../../types/posts";

interface PostTableRowProps {
  post: Post;
  onOpenTagDialog: (postId: number) => void;
}

export const PostsTableRow: React.FC<PostTableRowProps> = ({
  post,
  onOpenTagDialog,
}) => {
  const updateStatusMutation = useUpdatePostStatus();
  const removeTagMutation = useRemoveTag();

  const { created_at, id, platform, status, tags, text } = post;
  const handleStatusChange = (event: SelectChangeEvent) => {
    updateStatusMutation.mutate({
      id,
      status: event.target.value as PostStatus,
    });
  };
  const date = new Date(created_at).toLocaleDateString();
  
  const handleRemoveTag = (tag: string) =>
    removeTagMutation.mutate({ id, tag });

  const renderTags = tags.map((tag) => (
    <Chip
      key={tag}
      label={tag}
      size="small"
      onDelete={() => handleRemoveTag(tag)}
      deleteIcon={<DeleteIcon />}
    />
  ));

  return (
    <TableRow>
      <TableCell>{id}</TableCell>
      <TableCell>
        <Chip label={PLATFORM_LABELS[platform]} size="small" color="default" />
      </TableCell>
      <TableCell>{text}</TableCell>
      <TableCell>
        <Select
          value={status}
          onChange={handleStatusChange}
          size="small"
          fullWidth
          disabled={updateStatusMutation.isPending}
        >
          {ALL_STATUSES.map((status) => (
            <MenuItem key={status} value={status}>
              {STATUS_LABELS[status]}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      <TableCell>
        <Box display="flex" flexWrap="wrap" gap={0.5} alignItems="center">
          {renderTags}
          <IconButton size="small" onClick={() => onOpenTagDialog(id)}>
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      </TableCell>
      <TableCell>{date}</TableCell>
    </TableRow>
  );
};
