
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import fs from "fs";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
  })
);

app.use(express.json());

/* =========================
   UPLOAD FOLDER
========================= */

const uploadDir = process.env.VERCEL
  ? path.join("/tmp", "uploads")
  : path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

app.use("/uploads", express.static(uploadDir));

/* =========================
   MONGODB
========================= */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log("MongoDB Error:", error.message);
  });

/* =========================
   PDF MODEL
========================= */

const pdfSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    classNo: {
      type: Number,
      required: true
    },
    subject: {
      type: String,
      required: true
    },
    chapter: {
      type: String,
      required: true
    },
    fileName: {
      type: String,
      required: true
    },
    fileUrl: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const PDF = mongoose.model("PDF", pdfSchema);

/* =========================
   MULTER
========================= */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

const upload = multer({
  storage
});

/* =========================
   ADMIN AUTH
========================= */

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Login required"
    });
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
}

/* =========================
   HOME
========================= */

app.get("/", (req, res) => {
  res.json({
    message: "NCERT Study Backend Running"
  });
});

/* =========================
   ADMIN LOGIN
========================= */

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username !== process.env.ADMIN_USER ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    return res.status(401).json({
      message: "Wrong username or password"
    });
  }

  const token = jwt.sign(
    {
      username
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  res.json({
    message: "Login successful",
    token
  });
});

/* =========================
   GET ALL PDFs
========================= */

app.get("/api/pdfs", async (req, res) => {
  try {
    const pdfs = await PDF.find().sort({
      createdAt: -1
    });

    res.json(pdfs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/* =========================
   GET PDFs BY CLASS
========================= */

app.get("/api/pdfs/class/:classNo", async (req, res) => {
  try {
    const pdfs = await PDF.find({
      classNo: Number(req.params.classNo)
    }).sort({
      subject: 1,
      chapter: 1
    });

    res.json(pdfs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

/* =========================
   UPLOAD PDF
========================= */

app.post(
  "/api/pdfs",
  authMiddleware,
  upload.single("pdf"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "PDF file required"
        });
      }

      const {
        title,
        classNo,
        subject,
        chapter
      } = req.body;

      const newPDF = await PDF.create({
        title,
        classNo: Number(classNo),
        subject,
        chapter,
        fileName: req.file.filename,
        fileUrl: `/uploads/${req.file.filename}`
      });

      res.status(201).json({
        message: "PDF uploaded successfully",
        pdf: newPDF
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

/* =========================
   DELETE PDF
========================= */

app.delete(
  "/api/pdfs/:id",
  authMiddleware,
  async (req, res) => {
    try {
      const pdf = await PDF.findById(req.params.id);

      if (!pdf) {
        return res.status(404).json({
          message: "PDF not found"
        });
      }

      const filePath = path.join(
        uploadDir,
        pdf.fileName
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      await PDF.findByIdAndDelete(req.params.id);

      res.json({
        message: "PDF deleted successfully"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  }
);

/* =========================
   SERVER
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `NCERT Study Backend running on port ${PORT}`
  );
});
