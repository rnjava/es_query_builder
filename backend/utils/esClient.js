import { Client } from "@elastic/elasticsearch";
import fs from 'fs';

export const createClient = ({ url, username, password, apiKey }) => {
  const auth = apiKey ? { apiKey } : { username, password };
  return new Client({
    node: url,
    auth,
    tls: {
        ca: fs.readFileSync("./ca.crt")
    },
    ssl: { rejectUnauthorized: false }
  });
};