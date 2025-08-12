import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import prisma from "./db/prisma.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  res.json({ message: "Server up and running" });
});

app.get("/content", async (req, res) => {
  try {
    const content = await prisma.content.findMany();
    return res.json({ success: true, data: content });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, error: "Failed to fetch content" });
  }
});

app.post("/lead", async (req, res) => {
  try {
    const body = req.body;
    if (!body?.name || !body?.phone || !body?.email) {
      return res.status(400).json({
        success: false,
        error: "Name, phone, and email are required.",
      });
    }

    const lead = await prisma.lead.create({
      data: {
        name: body?.name,
        email: body?.email?.toLowerCase(),
        phone: body?.phone,
      },
    });

    return res.json({ success: true, data: lead });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, error: "Failed to submit form" });
  }
});

app.get("/admin/lead", async (req, res) => {
  try {
    const content = await prisma.lead.findMany();
    return res.json({ success: true, data: content });
  } catch (error) {
    console.log(error);
    return res.json({ success: false, error: "Failed to fetch leads" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
