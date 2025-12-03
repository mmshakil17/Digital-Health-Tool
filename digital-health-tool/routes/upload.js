const express = require("express");
const multer = require("multer");
const auth = require("../middleware/authMiddleware");
const { uploadFile } = require("../controllers/uploadController");

const router = express.Router();

// Storage settings
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// File filter
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const types = ["application/pdf", "image/jpeg"];
    if (types.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type"));
    }
  }
});

router.post("/", auth, upload.single("file"), uploadFile);

module.exports = router;