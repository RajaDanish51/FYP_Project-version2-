import express from "express";
import multer from "multer";
import { spawn } from "child_process";
import path from "path";
import cors from "cors";
import fs from "fs";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

// ===== MongoDB Connection =====
const mongoURI = "mongodb+srv://rajadaanish9:%23Badri313%23@fyp.pl9x5kv.mongodb.net/fight_detection";
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ===== Schema =====
const detectionSchema = new mongoose.Schema({
  result: String,
  detection_time: String,
  confidence: Number,
  segments: [{ start: Number, end: Number }],
  proof_frame: String,
  createdAt: { type: Date, default: Date.now },
});

const Detection = mongoose.model("Detection", detectionSchema);

// ===== Upload Config =====
const uploadFolder = "uploads";
if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadFolder),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ===== POST /upload-video =====
app.post("/upload-video", upload.single("video"), (req, res) => {
  const videoPath = path.resolve(req.file.path);
  console.log("📹 Video received:", videoPath);

  const python = spawn("python", ["model_predict.py", videoPath]);
  let output = "";
  let errorOutput = "";

  python.stdout.on("data", (data) => (output += data.toString()));
  python.stderr.on("data", (data) => (errorOutput += data.toString()));

  python.on("close", async (code) => {
    console.log(`✅ Python finished with code ${code}`);

    // Extract the RESULT_FILE path from stdout
    const match = output.match(/RESULT_FILE:\s*(.*\.json)/);
    if (!match) {
      console.error("❌ No result file path found in Python output");
      console.log("Raw output:", output);
      return res.status(500).json({ error: "No result file found" });
    }

    const resultPath = match[1].trim();

    try {
      const jsonData = fs.readFileSync(resultPath, "utf-8");
      const parsed = JSON.parse(jsonData);

      if (parsed.result === "FIGHT DETECTED") {
        const record = new Detection(parsed);
        await record.save();
        console.log("✅ Saved detection to MongoDB");
      }

      res.json(parsed);
    } catch (e) {
      console.error("❌ Failed to read or parse JSON:", e);
      res.status(500).json({ error: "Failed to process Python result" });
    }
  });
});


// ===== GET /get-detections =====
app.get("/get-detections", async (req, res) => {
  try {
    const detections = await Detection.find().sort({ createdAt: -1 });
    res.json(detections);
  } catch (err) {
    console.error("❌ Error fetching detections:", err);
    res.status(500).json({ error: "Failed to fetch detections" });
  }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
