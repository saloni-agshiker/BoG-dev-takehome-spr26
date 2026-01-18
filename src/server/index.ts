// import core dependencies, environment variables, routes
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import requestRoutes from "./routes/request";

// creates Express app server instance
const app = express();

// loads all environment variables
dotenv.config();

// enables middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// registers routes
app.use("/api/request", requestRoutes);

// connects to mongodb
mongoose
  .connect(process.env.MONGODB_URI || 'default_uri')
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err: Error) => console.error("Mongo connection error:", err));