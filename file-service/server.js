// src/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fileRoutes from "./src/routes/fileRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use("/api", fileRoutes);

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => console.log(` File-service en écoute sur le port ${PORT}`));
