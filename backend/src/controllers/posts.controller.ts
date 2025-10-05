import { Request, Response } from "express";
import * as postsService from "../services/posts.service";
import {
  PaginationParams,
  Platform,
  PostFilters,
  Status,
  VALID_STATUSES,
} from "../types/posts.type";

export const getPosts = (req: Request, res: Response): void => {
  try {
    const filters: PostFilters = {
      status: req.query.status as Status,
      platform: req.query.platform as Platform,
      tag: req.query.tag as string,
      search: req.query.search as string,
    };

    const pagination: PaginationParams = {
      offset: Number(req.query.offset) || 0,
      limit: Number(req.query.limit) || 10,
    };

    const result = postsService.getPosts(filters, pagination);
    res.json(result);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateStatus = (req: Request, res: Response): void => {
  try {
    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      res.status(400).json({ error: "Invalid status" });
      return;
    }

    const post = postsService.updatePostStatus(Number(req.params.id), status);

    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    res.json({ success: true, post });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const addTag = (req: Request, res: Response): void => {
  try {
    const { tag } = req.body;

    if (!tag || typeof tag !== "string") {
      res.status(400).json({ error: "Tag is required" });
      return;
    }

    const post = postsService.addTag(Number(req.params.id), tag);

    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    res.json({ success: true, post });
  } catch (error: any) {
    if (error.message === "Tag already exists") {
      res.status(400).json({ error: error.message });
      return;
    }
    console.error("Error adding tag:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const removeTag = (req: Request, res: Response): void => {
  try {
    const post = postsService.removeTag(Number(req.params.id), req.params.tag);

    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    res.json({ success: true, post });
  } catch (error: any) {
    if (error.message === "Tag not found") {
      res.status(404).json({ error: error.message });
      return;
    }
    console.error("Error removing tag:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
