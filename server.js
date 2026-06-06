import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = 'mongodb://localhost:27017/bandipapad';
let isMongoConnected = false;

console.log('Attempting to connect to MongoDB...');
mongoose.connect(MONGO_URI)
  .then(() => {
    isMongoConnected = true;
    console.log('Successfully connected to MongoDB.');
  })
  .catch((err) => {
    console.warn('MongoDB connection failed. Falling back to enquiries.json file database.');
    console.warn('Reason:', err.message);
  });

// Enquiry Schema
const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  profile: { type: String, required: true },
  cityState: { type: String },
  flavor: { type: String },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);

// File Database Paths & Helpers
const JSON_DB_PATH = path.join(__dirname, 'enquiries.json');

function saveToJSONFile(data) {
  let enquiries = [];
  if (fs.existsSync(JSON_DB_PATH)) {
    try {
      const fileData = fs.readFileSync(JSON_DB_PATH, 'utf8');
      enquiries = JSON.parse(fileData);
    } catch (e) {
      console.error('Error parsing enquiries.json, resetting database file.', e);
      enquiries = [];
    }
  }
  const newEnquiry = {
    _id: new mongoose.Types.ObjectId().toString(),
    ...data,
    createdAt: new Date().toISOString()
  };
  enquiries.push(newEnquiry);
  fs.writeFileSync(JSON_DB_PATH, JSON.stringify(enquiries, null, 2), 'utf8');
  return newEnquiry;
}

function getFromJSONFile() {
  if (fs.existsSync(JSON_DB_PATH)) {
    try {
      const fileData = fs.readFileSync(JSON_DB_PATH, 'utf8');
      return JSON.parse(fileData);
    } catch (e) {
      console.error('Error reading enquiries.json.', e);
      return [];
    }
  }
  return [];
}

// API Routes
app.post('/api/enquiries', async (req, res) => {
  const { name, phone, profile, cityState, flavor, notes } = req.body;

  if (!name || !phone || !profile) {
    return res.status(400).json({ success: false, error: 'Name, Phone, and Buyer Profile are required.' });
  }

  const enquiryData = { name, phone, profile, cityState, flavor, notes };

  if (isMongoConnected) {
    try {
      const newEnquiry = new Enquiry(enquiryData);
      await newEnquiry.save();
      return res.status(201).json({ success: true, data: newEnquiry, db: 'mongodb' });
    } catch (err) {
      console.error('Error saving to MongoDB, writing to JSON fallback instead.', err);
    }
  }

  // Fallback to JSON file if Mongo is down or failed
  try {
    const savedData = saveToJSONFile(enquiryData);
    return res.status(201).json({ success: true, data: savedData, db: 'file' });
  } catch (fileErr) {
    return res.status(500).json({ success: false, error: 'Failed to write enquiry to disk.' });
  }
});

app.get('/api/enquiries', async (req, res) => {
  if (isMongoConnected) {
    try {
      const enquiries = await Enquiry.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: enquiries.length, data: enquiries, db: 'mongodb' });
    } catch (err) {
      console.error('Error fetching from MongoDB, reading from JSON fallback.', err);
    }
  }

  // Fallback
  const enquiries = getFromJSONFile();
  return res.json({ success: true, count: enquiries.length, data: enquiries.reverse(), db: 'file' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', mongoConnected: isMongoConnected });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Access from your network: http://10.57.17.12:${PORT}`);
});
