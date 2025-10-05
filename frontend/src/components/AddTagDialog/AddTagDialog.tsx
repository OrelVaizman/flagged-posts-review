import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { useAddTag } from "../../hooks/usePosts";

interface AddTagDialogProps {
  open: boolean;
  postId: number | null;
  onClose: () => void;
}

export const AddTagDialog: React.FC<AddTagDialogProps> = ({
  open,
  postId,
  onClose,
}) => {
  const [newTag, setNewTag] = useState("");
  const addTagMutation = useAddTag();

  useEffect(() => {
    if (!open) {
      setNewTag("");
    }
  }, [open]);

  const handleAddTag = () => {
    if (postId && newTag.trim()) {
      addTagMutation.mutate(
        { id: postId, tag: newTag.trim() },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTag();
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Tag</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Tag"
          fullWidth
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={addTagMutation.isPending}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={addTagMutation.isPending}>
          Cancel
        </Button>
        <Button
          onClick={handleAddTag}
          variant="contained"
          disabled={!newTag.trim() || addTagMutation.isPending}
        >
          {addTagMutation.isPending ? "Adding..." : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
