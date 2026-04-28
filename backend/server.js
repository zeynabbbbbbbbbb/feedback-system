const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api", feedbackRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = 5000;

mongoose
  .connect("mongodb+srv://zaynab:1234@cluster0.ym8j7h.mongodb.net/feedbackDB?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));