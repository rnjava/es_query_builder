import express from "express";
import { Parser } from "json2csv";
import { createClient } from "../utils/esClient.js";

const router = express.Router();

router.post("/toCSV", async (req, res) => {
  const { url, username, password, apiKey, indices, query } = req.body;
  const client = createClient({ url, username, password, apiKey });

  res.setHeader("Content-Disposition", "attachment; filename=export.csv");
  res.setHeader("Content-Type", "application/json");

  try {
    const { clusterUrl, apiKey, username, password, indices, query } = req.body;

    const client = createClient({ url, username, password, apiKey });

    // Ensure the query is JSON
    const parsedQuery = typeof query === "string" ? JSON.parse(query) : query;
    const scrollTime = "2m"; // how long to keep scroll context alive
    const batchSize = 1000;  // number of docs per scroll batch
    res.flushHeaders();
    const parser = new Parser();

      // Initial search
    let response = await client.search({
      index: indices,
      scroll: scrollTime,
      size: batchSize,
      body: parsedQuery, // must be an object, not a string
    });


    let scrollId = response._scroll_id;
    let hits = response.hits.hits;

    if (!hits.length) {
      res.end();
      return;
    }

       // Write header + first batch
    const csvHeader = parser.parse([hits[0]._source]).split("\n")[0];
    res.write(csvHeader + "\n");
    res.write(parser.parse(hits.map((h) => h._source)).split("\n").slice(1).join("\n") + "\n");

    // Process subsequent scroll batches
    while (hits.length > 0) {
      response = await client.scroll({ scroll_id: scrollId, scroll: scrollTime });
      scrollId = response._scroll_id;
      hits = response.hits.hits;

      if (!hits.length) break;

      // Stream next batch
      const csvChunk = parser
        .parse(hits.map((h) => h._source))
        .split("\n")
        .slice(1)
        .join("\n");

      res.write(csvChunk + "\n");
    }

    // Clear scroll context
    await client.clearScroll({ scroll_id: scrollId });

    res.end();
    // const response = await client.search({
    //   index: indices,
    //   scroll: scrollTime,
    //   size: 1500,
    //   body: parsedQuery, // must be an object, not a string
    // });

    // const hits = response.hits.hits.map((hit) => hit._source);
   
    // const csv = parser.parse(hits);

    // res.setHeader("Content-Disposition", "attachment; filename=export.csv");
    // res.setHeader("Content-Type", "text/csv");
    // res.status(200).send(csv);


  } catch (error) {
    console.error("Export error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: err.message });
    } else {
      res.write(`\n# ERROR: ${err.message}`);
      res.end();
    }
  }
});

export default router;