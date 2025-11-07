import express from "express";
import { createClient } from "../utils/esClient.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { url, apiKey, index, username, password } = req.body;

//   if (!url || !apiKey || !index) {
//     return res.status(400).json({ error: "Missing parameters" });
//   }

try {
//     const client = new Client({
//       node: url,
//       auth: { apiKey },
//       tls: { rejectUnauthorized: false },
//     });
   const client = createClient({ url, username, password, apiKey });

    const response = await client.fieldCaps({
      index,
      fields: "*",
    });

    const fields = Object.keys(response.fields || {}).map((f) => ({
      name: f,
      type: Object.keys(response.fields[f])[0],
    }));

    res.json({ fields });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
