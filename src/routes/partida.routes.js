import { Router } from "express";
import {
    obtenerPartidas,
    crearPartida,
    adivinarNumero
} from "../controllers/partida.controller.js";

const router = Router();

router.get("/", obtenerPartidas);
router.post("/", crearPartida);
router.post("/:id/adivinar", adivinarNumero);

export default router;