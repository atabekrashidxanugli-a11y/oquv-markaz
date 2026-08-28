require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const coursesRouter = require("./routes/courses");
const teachersRouter = require("./routes/teachers");
const applicationsRouter = require("./routes/applications");
const adminRouter = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// --- API route'lar ---
app.use("/api/courses", coursesRouter);
app.use("/api/teachers", teachersRouter);
app.use("/api/applications", applicationsRouter);
app.use("/api/admin", adminRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// --- Frontend statik fayllarni xizmat qilish ---
const FRONTEND_DIR = path.join(__dirname, "..", "frontend");
app.use(express.static(FRONTEND_DIR));

// Aniqlanmagan sahifalar uchun bosh sahifaga yo'naltirish emas — 404 API uchun,
// lekin frontenddagi noaniq yo'llar index.html'ga tushadi (oddiy SPA-fallback emas,
// chunki bu ko'p sahifali sayt; shunchaki 404.html yo'q bo'lsa xabar beramiz).
app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "So'ralgan API topilmadi" });
  }
  res.status(404).sendFile(path.join(FRONTEND_DIR, "404.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Server ishga tushdi: http://localhost:${PORT}`);
});
