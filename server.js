// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let { comments } = require("./comments.json");

// Return all comments
app.get("/comments", (req, res) => {
  res.json(comments);
});

// Add new comment
app.post("/comments", (req, res) => {
  const newComment = {
    id: req.body.id,
    author: req.body.author,
    text: req.body.text,
    date: new Date().toISOString(),
    likes: 0,
    image: req.body.image || ""
  };
  comments.push(newComment);
  res.json(newComment);
});

// Edit comment
app.put("/comments/:id", (req, res) => {
  const { id } = req.params;
  const comment = comments.find(c => c.id === id);
  if (!comment) return res.status(404).json({ error: "Not found" });

  comment.text = req.body.text;
  res.json(comment);
});

// Delete comment
app.delete("/comments/:id", (req, res) => {
  comments = comments.filter(c => c.id !== req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));