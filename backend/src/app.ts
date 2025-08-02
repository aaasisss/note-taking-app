import express from "express";
import cors from "cors";
import itemRoutes from "./routes/itemRoutes";
import { errorHandler } from "./middlewares/errorHandler";
import noteRoutes from "./routes/noteRoutes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/api/items", itemRoutes);
app.use("/api/notes", noteRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello world!" });
  return;
});

export default app;
