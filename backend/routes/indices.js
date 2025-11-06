import express from "express";
import { createClient } from "../utils/esClient.js";
const router = express.Router();

router.post("/list", async (req, res) => {
  const { url, username, password, apiKey } = req.body;
  try {
    const client = createClient({ url, username, password, apiKey });
    // console.log(await client.cat.indices({ format: "json" }))
    const response  = await client.cat.indices({ format: "json" });
    
    const nonSystemIndices = response.filter(index => !index.index.startsWith('.'));

    const indices = nonSystemIndices.map(i => i.index);
    res.json(indices);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;