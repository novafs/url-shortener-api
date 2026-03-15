import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import urlRoutes from "./src/routes/urlRoute.js";

dotenv.config();
const port = process.env.PORT || 4000;
const app = express();
app.use(express.json());

// Security middleware
app.use(
  cors({
    origin: '*',
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);
app.use(helmet());

// Routes
app.use("/api/urls", urlRoutes);


// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "URL Shortener API",
  });
});

// Initialize Swagger
// setupSwagger();

app.listen(port, () => {
  console.log("Server running on localhost:" + port);
});