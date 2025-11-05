import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./src/config/db.js";
import { swaggerSpec, swaggerUi } from "./src/config/swagger.js";
import { seedData } from "./src/seed/seed.js";
import authRoutes from "./src/routes/auth.routes.js";
import { connectRabbit } from "./src/config/rabbit.js";


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
await connectRabbit();
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Auth Service is running...");
});

const startServer = async () => {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  await seedData();
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

if (process.env.NODE_ENV !== "test") {
  startServer();
}

export default app;




