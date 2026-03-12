const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const { v4: uuid } = require("uuid");
const { authenticate } = require("../middleware/auth");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, process.env.UPLOAD_DIR || "./uploads"),
  filename: (req, file, cb) => cb(null, `${uuid()}${path.extname(file.originalname)}`),
});
const upload = multer({ storage, limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760 }, fileFilter: (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp|svg|mp4|mp3|pdf/;
  cb(null, allowed.test(path.extname(file.originalname).toLowerCase()));
} });

router.post("/image", authenticate, upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  res.json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename });
});

router.post("/images", authenticate, upload.array("files", 10), (req, res) => {
  if (!req.files?.length) return res.status(400).json({ error: "No files uploaded" });
  res.json({ files: req.files.map(f => ({ url: `/uploads/${f.filename}`, filename: f.filename })) });
});

module.exports = router;
