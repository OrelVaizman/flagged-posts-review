import { Router } from "express";
import * as postsController from "../controllers/posts.controller";

const router = Router();

router.get("/", postsController.getPosts);
router.patch("/:id/status", postsController.updateStatus);
router.post("/:id/tags", postsController.addTag);
router.delete("/:id/tags/:tag", postsController.removeTag);

export default router;
