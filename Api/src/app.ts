import express from "express";
import cors from "cors"; 
import expenseRoutes from "./routes/DepenseRoutes";
import setupSwagger from "./swagger";
import authRoutes from "./routes/AuthRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/depenses", expenseRoutes);

setupSwagger(app);

export default app;
