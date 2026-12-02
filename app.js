import express from "express";
import partidaRoutes from "./src/routes/partida.routes.js";

const app = express();

app.use(express.json());
app.use("/partidas", partidaRoutes);

export default app;