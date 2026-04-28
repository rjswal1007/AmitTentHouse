import cors from "cors";
import crypto from "node:crypto";
import dotenv from "dotenv";
import express from "express";
import fs from "node:fs/promises";
import morgan from "morgan";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT || 5001);
const host = process.env.HOST || "127.0.0.1";
const dataDir = path.resolve(__dirname, "../data");
const clientDist = path.resolve(__dirname, "../../frontend/dist");

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

const requiredFields = {
  bookings: ["name", "phone", "eventType", "eventDate", "location", "message"],
  contact: ["name", "phone", "message"]
};

function sanitizeSubmission(payload) {
  return Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [key, String(value || "").trim()])
  );
}

async function appendSubmission(fileName, payload) {
  await fs.mkdir(dataDir, { recursive: true });
  const filePath = path.join(dataDir, fileName);
  let existing = [];

  try {
    existing = JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const submission = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...payload
  };

  existing.push(submission);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2));
  return submission;
}

function validatePayload(type, payload) {
  const missing = requiredFields[type].filter((field) => !payload[field]);
  if (missing.length > 0) {
    return `Please fill: ${missing.join(", ")}.`;
  }
  return "";
}

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "Amit Tent & Light House API" });
});

app.post("/api/bookings", async (request, response, next) => {
  try {
    const payload = sanitizeSubmission(request.body);
    const validationMessage = validatePayload("bookings", payload);

    if (validationMessage) {
      response.status(400).json({ message: validationMessage });
      return;
    }

    await appendSubmission("bookings.json", payload);
    response.status(201).json({
      message: "Thank you! Your booking request has been received. We will contact you soon."
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/contact", async (request, response, next) => {
  try {
    const payload = sanitizeSubmission(request.body);
    const validationMessage = validatePayload("contact", payload);

    if (validationMessage) {
      response.status(400).json({ message: validationMessage });
      return;
    }

    await appendSubmission("contact.json", payload);
    response.status(201).json({
      message: "Message sent successfully. Amit Tent & Light House will get back to you shortly."
    });
  } catch (error) {
    next(error);
  }
});

app.use(express.static(clientDist));

app.get("*", (_request, response) => {
  response.sendFile(path.join(clientDist, "index.html"));
});

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ message: "Server error. Please try again later." });
});

app.listen(port, host, () => {
  console.log(`Amit Tent & Light House server running on http://${host}:${port}`);
});
