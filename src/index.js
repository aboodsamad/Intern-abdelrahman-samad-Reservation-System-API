import "dotenv/config";
import express from "express";
import { AppError } from "./util/AppError.js";
import { router } from "./routes/res.routes.js";
import {adminRouter} from "./routes/admin.routes.js";
import { checkId } from "./middleware/res.middleware.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());


app.use("/res", router);
app.use("/admin", adminRouter);

app.use((req, res) => {
  res.status(400).json({ error: "Route Not Found" });
});

app.use((err, req, res, next) => {
  if (err instanceof AppError)
    return res.status(err.statusCode).json({ error: err.message });
  console.log(err);
  return res.status(500).json({ error: "Internal server error" });
});
app.listen(PORT, () => console.log(`http:localhost:${PORT}`));
 