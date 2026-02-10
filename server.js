import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import './config/cloudinary.js'; // To initialize Cloudinary config

dotenv.config();

connectDB();

const app = express();

app.use(cors());

// express.json() is a built-in middleware function in Express. It parses incoming requests with JSON payloads and is based on body-parser.
// app.use(express.json());

// body-parser is a third-party middleware that is not part of Express. It is used to parse incoming request bodies in a middleware before your handlers, available under the req.body property.
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));