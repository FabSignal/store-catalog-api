import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";
import authRouter from "./src/routes/auth.routes.js";
import productsRouter from "./src/routes/products.routes.js";
import { notFound } from "./src/middlewares/not-found.js";

const app = express();
const PORT = process.env.PORT || 3000;

const corsOptions = {
  origin: process.env.CLIENT_ORIGIN || "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Products API is running",
    endpoints: {
      login: "POST /auth/login",
      products: "/api/products",
    },
  });
});

app.use("/auth", authRouter);
app.use("/api", productsRouter);

app.use(notFound);

if (process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

export default app;
