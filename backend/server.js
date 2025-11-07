import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import clusterRoutes from "./routes/clusters.js";
import indexRoutes from "./routes/indices.js";
import exportRoutes from "./routes/export.js";
import fieldsRoutes from "./routes/fields.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/clusters", clusterRoutes);
app.use("/api/indices", indexRoutes);
app.use("/api/export", exportRoutes);
app.use("/api/fields", fieldsRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));