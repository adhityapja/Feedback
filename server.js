const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/feedback", feedbackRoutes);

mongoose
  .connect("mongodb://localhost:27017/customerFeedback")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
