// src/routes/fileRoutes.js
import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { uploadFile, listFiles, deleteFile } from "../controllers/fileController.js";

const router = express.Router();

router.post("/upload", verifyToken, uploadFile);
router.get("/files", verifyToken, listFiles);
router.delete("/file/:id", verifyToken, deleteFile);

export default router;
