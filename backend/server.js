import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api", (req, res) => {
  res.json({ message: "Hello from the backend API 🚀" });
});

const PORT = 5000;
app.listen(PORT, "0.0.0.0", () =>
 console.log(`Backend running on port ${PORT}`)
);
