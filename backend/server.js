import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import path from "path";
import connectDb from './config/db.js';
import authRoute from './routes/authRoute.js';
import incomeRoute from './routes/incomeRoute.js';
import expenseRoute from './routes/expenseRoute.js';
import dashboardRoute from './routes/dashboardRoute.js';
// import path from 'path';
import { fileURLToPath } from 'url';


dotenv.config();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);



connectDb();

app.use(express.json());
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/income", incomeRoute);
app.use("/api/v1/expense", expenseRoute);
app.use("/api/v1/dashboard", dashboardRoute);
// Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`))