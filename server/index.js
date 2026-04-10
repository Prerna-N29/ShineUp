const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 NEW ROUTE
app.post("/recommend", (req, res) => {
  const { faceShape } = req.body;

  let styles = [];

  if (faceShape === "round") {
    styles = ["Layered Cut", "Side Part", "Long Waves"];
  } else if (faceShape === "oval") {
    styles = ["Bob Cut", "Straight Hair", "Pixie Cut"];
  } else {
    styles = ["Classic Style"];
  }

  res.json({ styles });
});

app.listen(5000, () => console.log("Server running on port 5000"));