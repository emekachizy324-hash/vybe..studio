const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3000;
const SECRET = "supersecretkey";
const DB_FILE = path.join(__dirname, "db.json");

// ---------------- MOCK DATABASE (JSON File) ----------------
const loadDB = () => {
  if (!fs.existsSync(DB_FILE)) {
    return { users: [], posts: [] };
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
};

const saveDB = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// ---------------- TOKEN BLACKLIST (logout) ----------------
const blacklistedTokens = new Set();

// ---------------- AUTH MIDDLEWARE ----------------
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });
  if (blacklistedTokens.has(token))
    return res.status(401).json({ message: "Token expired — please log in again" });
  try {
    const decoded = jwt.verify(token, SECRET);
    req.userId = decoded.id;
    req.username = decoded.username;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

// ---------------- REGISTER ----------------
app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "Username and password required" });

    const db = loadDB();
    const existing = db.users.find(u => u.username === username);
    if (existing)
      return res.status(409).json({ message: "Username already taken" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now().toString(), username, password: hashedPassword };
    db.users.push(newUser);
    saveDB(db);

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
});

// ---------------- LOGIN ----------------
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const db = loadDB();
    const user = db.users.find(u => u.username === username);
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user.id, username: user.username }, SECRET, {
      expiresIn: "1h",
    });

    res.json({ token, username: user.username });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
});

// ---------------- LOGOUT ----------------
app.post("/logout", auth, (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  blacklistedTokens.add(token);
  res.json({ message: "Logged out successfully" });
});

// ---------------- CREATE POST ----------------
app.post("/post", auth, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: "Content is required" });

    const db = loadDB();
    const newPost = {
      id: Date.now().toString(),
      userId: req.userId,
      username: req.username,
      content,
      createdAt: new Date().toISOString()
    };
    db.posts.push(newPost);
    saveDB(db);

    res.json({ message: "Post created", post: newPost });
  } catch (err) {
    res.status(500).json({ message: "Post creation failed", error: err.message });
  }
});

// ---------------- GET ALL POSTS ----------------
app.get("/posts", async (req, res) => {
  try {
    const db = loadDB();
    const sortedPosts = [...db.posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(sortedPosts);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch posts", error: err.message });
  }
});

// ---------------- FRONTEND ----------------
app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Social App</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', sans-serif; background: #0f0f0f; color: #eee; min-height: 100vh; padding: 24px; }
    h1 { color: #e11d48; margin-bottom: 20px; }
    .card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 12px; padding: 20px; margin-bottom: 16px; }
    input, textarea { width: 100%; padding: 10px 14px; border-radius: 8px; border: 1px solid #333; background: #111; color: #eee; font-size: 14px; margin-bottom: 10px; outline: none; }
    input:focus, textarea:focus { border-color: #e11d48; }
    button { padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; font-weight: 700; font-size: 14px; transition: all 0.2s; margin-right: 8px; margin-bottom: 8px; }
    .btn-primary { background: #e11d48; color: white; }
    .btn-primary:hover { background: #be123c; }
    .btn-secondary { background: #1f2937; color: #ccc; border: 1px solid #374151; }
    .btn-secondary:hover { border-color: #e11d48; color: #e11d48; }
    .btn-danger { background: #7f1d1d; color: #fca5a5; }
    .btn-danger:hover { background: #991b1b; }
    .post { background: #111; border: 1px solid #222; border-radius: 10px; padding: 14px 16px; margin-bottom: 10px; }
    .post-meta { font-size: 12px; color: #666; margin-top: 6px; }
    .post-author { font-weight: 700; color: #e11d48; font-size: 13px; }
    #status { margin: 12px 0; font-size: 13px; color: #a3a3a3; }
    #status.error { color: #f87171; }
    #status.success { color: #4ade80; }
    .section-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #555; margin-bottom: 10px; }
    .hidden { display: none; }
    #app { max-width: 560px; margin: 0 auto; }
  </style>
</head>
<body>
<div id="app">
  <h1>⚡ Social App</h1>

  <div class="card" id="auth-panel">
    <div class="section-title">Account</div>
    <input id="username" placeholder="Username" />
    <input id="password" placeholder="Password" type="password" />
    <div>
      <button class="btn-primary" onclick="login()">Login</button>
      <button class="btn-secondary" onclick="register()">Register</button>
    </div>
  </div>

  <div class="card hidden" id="post-panel">
    <div class="section-title">New Post</div>
    <textarea id="post-content" rows="3" placeholder="What's on your mind?"></textarea>
    <div>
      <button class="btn-primary" onclick="createPost()">Post</button>
      <button class="btn-secondary" onclick="loadPosts()">Refresh</button>
      <button class="btn-danger" onclick="logout()">Logout</button>
    </div>
  </div>

  <div id="status"></div>
  <div id="posts-feed"></div>
</div>

<script>
let token = "";
let currentUser = "";

function setStatus(msg, type = "") {
  const el = document.getElementById("status");
  el.textContent = msg;
  el.className = type;
}

async function register() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  if (!username || !password) return setStatus("Fill in both fields", "error");

  const res = await fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();
  setStatus(data.message, res.ok ? "success" : "error");
}

async function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  if (!username || !password) return setStatus("Fill in both fields", "error");

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();

  if (res.ok) {
    token = data.token;
    currentUser = data.username;
    document.getElementById("auth-panel").classList.add("hidden");
    document.getElementById("post-panel").classList.remove("hidden");
    setStatus("Welcome back, " + currentUser + "!", "success");
    loadPosts();
  } else {
    setStatus(data.message, "error");
  }
}

async function logout() {
  if (!token) return;
  setStatus("Signing out...");

  try {
    await fetch("/logout", {
      method: "POST",
      headers: { Authorization: "Bearer " + token }
    });
  } catch (e) { }

  token = "";
  currentUser = "";

  setTimeout(() => {
    window.close();
    if (!window.closed) {
      document.body.innerHTML = "<div style='font-family:sans-serif;text-align:center;padding:20vh 20px;background:#0f0f0f;min-height:100vh;color:#eee'><h2 style='color:#e11d48'>Signed out</h2><p style='margin:12px 0;color:#777'>You have been securely logged out.</p><a href='/' style='color:#e11d48;font-weight:700'>Login again</a></div>";
    }
  }, 800);
}

async function createPost() {
  const content = document.getElementById("post-content").value.trim();
  if (!content) return setStatus("Write something first", "error");

  const res = await fetch("/post", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ content })
  });
  const data = await res.json();

  if (res.ok) {
    document.getElementById("post-content").value = "";
    setStatus("Posted!", "success");
    loadPosts();
  } else {
    setStatus(data.message, "error");
  }
}

async function loadPosts() {
  const res = await fetch("/posts");
  const posts = await res.json();
  const feed = document.getElementById("posts-feed");

  if (!posts.length) {
    feed.innerHTML = "<p style='color:#555;text-align:center;padding:24px'>No posts yet. Be first!</p>";
    return;
  }

  feed.innerHTML = posts.map(p => \`
    <div class="post">
      <span class="post-author">@\${p.username || "unknown"}</span>
      <p style="margin-top:6px;font-size:15px">\${p.content}</p>
      <div class="post-meta">\${new Date(p.createdAt).toLocaleString()}</div>
    </div>
  \`).join("");
}

loadPosts();
</script>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log("✅ Server running on http://localhost:" + PORT);
});
