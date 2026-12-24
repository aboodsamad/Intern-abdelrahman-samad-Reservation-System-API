import "dotenv/config";
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.use((req, res) => {
  res.status(400).json({ error: "Route Not Found" });
});

app.listen(PORT, () => console.log(`http:localhost:${PORT}`));
