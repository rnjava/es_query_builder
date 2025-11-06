import express from "express";
import { createClient } from "../utils/esClient.js";
const router = express.Router();

router.post("/connect", async (req, res) => {
  const { url, username, password, apiKey } = req.body;
  try {
    const client = createClient({ url, username, password, apiKey });
    await client.ping();
    res.json({ success: true, message: "Connected successfully" });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

export default router;