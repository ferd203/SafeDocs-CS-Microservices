import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createProxyMiddleware } from "http-proxy-middleware";
import { verifyToken } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Routes publiques : Auth
app.use(
  "/login",
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL,
    changeOrigin: true,
  })
);

app.use(
  "/signup",
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL,
    changeOrigin: true,
  })
);

// ✅ Routes protégées : File Service
app.use(
  "/api/files",
  verifyToken,
  createProxyMiddleware({
    target: process.env.FILE_SERVICE_URL,
    changeOrigin: true,
  })
);

app.use(
  "/api/upload",
  verifyToken,
  createProxyMiddleware({
    target: process.env.FILE_SERVICE_URL,
    changeOrigin: true,
  })
);

const PORT = process.env.GATEWAY_PORT || 3001;
app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));
