const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* HOME */
app.get("/", (req, res) => {
  res.json({ message: "API Running 🚀" });
});

/* REGISTER */
app.post("/register", async (req, res) => {
  try {

    const { name, email, password } = req.body;

    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1,$2,$3) RETURNING *",
      [name, email, password]
    );

    res.json({
      message: "Registered Successfully ✔",
      user: result.rows[0]
    });

  } catch (err) {

    if (err.code === "23505") {
      return res.status(400).json({
        message: "Email already registered ❌"
      });
    }

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* LOGIN */
app.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(401).json({
        message: "Email not found ❌"
      });
    }

    if (user.rows[0].password !== password) {
      return res.status(401).json({
        message: "Wrong password ❌"
      });
    }

    res.json({
      message: "Login Success ✔",
      user: user.rows[0]
    });

  } catch (err) {

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* CREATE POST */
app.post("/posts", async (req, res) => {
  try {

    const { title, content } = req.body;

    const newPost = await pool.query(
      "INSERT INTO posts (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );

    res.json({
      message: "Post Created ✔",
      post: newPost.rows[0]
    });

  } catch (err) {

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* GET ALL POSTS */
app.get("/posts", async (req, res) => {
  try {

    const allPosts = await pool.query(
      "SELECT * FROM posts ORDER BY id DESC"
    );

    res.json(allPosts.rows);

  } catch (err) {

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* UPDATE POST */
app.put("/posts/:id", async (req, res) => {
  try {

    const { id } = req.params;
    const { title, content } = req.body;

    await pool.query(
      "UPDATE posts SET title=$1, content=$2 WHERE id=$3",
      [title, content, id]
    );

    res.json({
      message: "Post Updated ✔"
    });

  } catch (err) {

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* DELETE POST */
app.delete("/posts/:id", async (req, res) => {
  try {

    const { id } = req.params;

    await pool.query(
      "DELETE FROM posts WHERE id=$1",
      [id]
    );

    res.json({
      message: "Post Deleted ✔"
    });

  } catch (err) {

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* ADD COMMENT */
app.post("/comments", async (req, res) => {
  try {

    const { post_id, text } = req.body;

    const newComment = await pool.query(
      "INSERT INTO comments (post_id, text) VALUES ($1, $2) RETURNING *",
    [post_id, text]
);

    res.json({
      message: "Comment Added ✔",
      comment: newComment.rows[0]
    });

  } catch (err) {

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* GET COMMENTS */
app.get("/comments", async (req, res) => {
  try {

    const allComments = await pool.query(
      "SELECT * FROM comments ORDER BY id DESC"
    );

    res.json(allComments.rows);

  } catch (err) {

    res.status(500).json({
      message: "Server error"
    });
  }
});

/* START */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});